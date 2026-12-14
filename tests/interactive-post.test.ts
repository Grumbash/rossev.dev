import { readFileSync } from 'node:fs';
import { expect, test } from 'bun:test';
import { article, articleParts } from '../src/data/interactive-post';
import { buildSite } from './fixtures/build';
import { BLOG_POSTS } from '../src/data/posts';
import { parseSource, validateDraft } from '../scripts/ci/writing';
const read=(path:string)=>readFileSync(path,'utf8');
const marker = ':::interactive{component="InterviewChecklist"}\n:::';
test('only known, standalone directives mount once, and examples stay code',()=>{
  expect(articleParts(marker)).toEqual([{widget:'InterviewChecklist'}]);
  expect(articleParts('```md\n'+marker+'\n```')[0]).toHaveProperty('html');
  expect(articleParts('<script>fail()</script>')[0]).toEqual({html:'<p>&lt;script&gt;fail()&lt;/script&gt;</p>'});
  expect(()=>articleParts(marker.replace('InterviewChecklist','Unknown'))).toThrow();
  expect(()=>articleParts(marker+'\n\n'+marker)).toThrow();
});
test('an incomplete translation cannot drop either widget',()=>{
  const source=parseSource(article+'.md',read('src/content/writing/'+article+'.md'));
  if(!source.ok)throw Error(source.errors.join(', '));
  const p=BLOG_POSTS.find(post=>post.slug===article)!;
  const draft={title:p.title.ru,tags:p.tags,takeaway:p.takeaway, ...p.brief,body:p.body!.ru};
  expect(validateDraft(draft,source.source).ok).toBe(true);
  expect(validateDraft({...draft,body:draft.body.replace(marker,'')},source.source).ok).toBe(false);
});
test('the rendered article has the correct recorded results, without adding script tags or widgets to the brief',()=>{
  buildSite();
  const p=BLOG_POSTS.find(post=>post.slug===article)!;
  const {data}=JSON.parse(read('public/articles/'+article+'/results.json'));
  for (const lang of ['', '/ru']) {
    const html=read('dist'+lang+'/writing/'+article+'/index.html');
    expect(html.includes(':::interactive')).toBe(false);
    expect(html.match(/class="iv-row"/g)?.length).toBe(47);
    expect(html.match(/class="iv-case"/g)?.length).toBe(6);
    expect(html.match(/<figure>/g)?.length).toBe(4);
    const shown=Array.from(html.matchAll(/class="iv-result" data-state="(\w+)">\s*<span>[^<]*<\/span><b>(.*?)<\/b>/g),m=>[m[1],m[2]]);
    const expected=data.flatMap(({runs}:any)=>runs[0].log.flatMap((_:any,j:number)=>runs.map(({log}:any)=>{
      const e=log[j];return [e.stale?'stale':e.shown?'match':'waiting',e.shown||'∅'];
    })));
    expect(shown).toEqual(expected);
    expect(shown.length).toBe(96);
    expect(html.split('<article ')[1].split('</article>')[0]).not.toContain('<script');
    expect(read('dist'+lang+'/partials/post-'+p.id+'/index.html')).not.toContain('iv-run');
  }
});

test('the event log is reproducible and stale results stay stale until replaced', async () => {
  const base = 'public/articles/' + article;
  const recorded = JSON.parse(read(base + '/results.json'));
  const { data, summary, checkConstructor } = await import('../public/articles/javascript-interview-2027/replay.mjs');
  expect(recorded).toEqual({ constructorCheck: checkConstructor(), data, summary });
  expect(summary.map(v => [v.stale, v.wrongEnd])).toEqual([[4, 2], [2, 1], [0, 0]]);
  for (const scenario of data) {
    for (const run of scenario.runs) {
      for (const event of run.log) {
        expect(event.stale).toBe(event.shown !== '' && event.shown !== event.input);
      }
    }
  }
});

test('the 47 decisions agree with the chart and the downloadable file', () => {
  const rows = JSON.parse(read('src/components/interactive/checklist.json'));
  expect(new Set(rows.map(row => row.id)).size).toBe(47);
  expect(['Keep', 'Rewrite', 'Cut'].map(c => rows.filter(row => row.decision === c).length)).toEqual([9,22,16]);
  const csv = read('public/articles/' + article + '/checklist.csv').trim().split(/\r?\n/).slice(1);
  expect(csv).toEqual(rows.map(r => [r.id, r.section, r.decision, r.topic, r.note]
    .map(s => '"' + s.replaceAll('"','""') + '"').join(',')));
});

// Run in the site's Chrome CI job. The controls depend on CSS :has() and
// native checked states, so counting markup alone cannot confirm they work.
import { hasChrome, probeServer } from './fixtures/probe';

test.skipIf(!hasChrome())('filter topics and compare the search results on both pages', async () => {
  buildSite();
  const server = probeServer(() => `<script>
    const visible = selector => [...document.querySelectorAll(selector)].filter(el => el.getClientRects().length);
    document.querySelector('.iv-list summary').click();
    const counts = [...document.querySelectorAll('.iv-list input')].map(input => {
      input.click();
      return visible('.iv-row').length;
    });
    const select = document.querySelector('.iv-run select');
    const results = [];
    for (const option of select.options) {
      select.value = option.value;
      for (const input of visible('.iv-case input')) {
        input.click();
        results.push(visible('.iv-panel .iv-result').map(el => [el.dataset.state, el.querySelector('b').textContent]));
      }
    }
    const out = document.createElement('pre');
    out.id = '__probe';
    out.textContent = JSON.stringify({ counts, results });
    document.body.appendChild(out);
  </script>`);
  try {
    const {data} = JSON.parse(read('public/articles/' + article + '/results.json'));
    const results = data.flatMap(({runs}) => runs[0].log.map((_, i) => runs.map(({log}) => {
      const e = log[i];
      return [e.stale ? 'stale' : e.shown ? 'match' : 'waiting', e.shown || '∅'];
    })));
    for (const prefix of ['', '/ru']) {
      expect(await server.run(prefix + '/writing/' + article + '/', 'interview')).toEqual({ counts: [47,9,22,16], results });
    }
  } finally {
    server.stop();
  }
}, 100_000);
