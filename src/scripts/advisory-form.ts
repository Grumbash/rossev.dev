import { track } from './analytics';
import { visit } from './attribution';

// Keep the draft in memory only. Analytics, URLs and browser storage never get the answers.
for (const form of document.querySelectorAll<HTMLFormElement>('form[data-intake]')) {
  const status = form.querySelector<HTMLElement>('[role=status]')!;
  const send = form.querySelector<HTMLButtonElement>('[type=submit]')!;
  const recovery = form.querySelector<HTMLElement>('[data-recovery]')!;
  const draft = recovery.querySelector('textarea')!;
  const answers = [...form.querySelectorAll<HTMLTextAreaElement>('textarea[name]')];
  type State = 'copied' | 'copyFail' | 'pending' | 'success' | 'failure';
  let state: State | undefined;
  function show(next: State) {
    state = next;
    status.textContent = form.dataset[next]!;
  }
  document.addEventListener('site:lang', () => {
    if (state) show(state);
  });

  recovery.querySelector('button')!.addEventListener('click', async () => {
    draft.value = answers.map(field => field.labels[0].querySelector('span')!.textContent + '\n' + field.value).join('\n\n');
    try {
      await navigator.clipboard.writeText(draft.value);
      show('copied');
    } catch {
      show('copyFail');
      draft.hidden = false;
      draft.select();
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (send.disabled) return;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => body.set(key, String(value)));
    // The site can switch languages in place while retaining all input values.
    body.set('lang', document.documentElement.lang);
    const touch = visit();
    if (touch) for (const [key, value] of Object.entries(touch)) body.set(key, value);
    const fields = [form.querySelector<HTMLInputElement>('[type=email]')!, ...answers];
    send.disabled = true;
    fields.forEach(field => field.readOnly = true);
    recovery.hidden = draft.hidden = true;
    show('pending');
    try {
      const response = await fetch(form.action, {
        method: 'POST', body, headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(25000)
      });
      if (!response.ok || (await response.json()).saved !== true) throw new Error();
      track('advisory_saved', {
        service: body.get('service') === 'call' ? 'call' : 'diagnostics',
        lang: body.get('lang') === 'ru' ? 'ru' : 'en'
      });
      form.reset();
      draft.value = '';
      show('success');
    } catch {
      recovery.hidden = false;
      show('failure');
    } finally {
      send.disabled = false;
      fields.forEach(field => field.readOnly = false);
    }
  });
}
