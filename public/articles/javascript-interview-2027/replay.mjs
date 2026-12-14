// No dependencies. Run with node replay.mjs or bun replay.mjs.
// Times are in virtual milliseconds. For each edit: [time, text, absolute time of
// response if sent]. An empty edit clears results. There are no tied events.
export const cases = [
  ['Fast typing',       [[0,'rea',520], [100,'react',760]]],
  ['Slow typing',       [[0,'rea',310], [400,'react',760]]],
  ['During debounce',   [[0,'rea',520], [400,'react',760]]],
  ['Both in flight',    [[0,'rea',710], [400,'react',760]]],
  ['Reversed replies',  [[0,'rea',900], [400,'react',760]]],
  ['Cleared field',     [[0,'rea',520], [400,'',null]]]
]
export const guards = ['Debounce only', 'Latest request', 'Latest edit']
export function replay(edits, guard) {
  let queue = [], pending, issued = 0, epoch = 0, input = '', shown = ''
  const log = []
  // The previous result can still be on screen when the next request leaves.
  const record = (at, event) =>
    log.push({at, event, input, shown, stale: shown !== '' && shown !== input})
  const schedule = (at, run) => {
    const job = {at, run}
    queue.push(job)
    return job
  }
  for (const [at, text, reply] of edits) {
    schedule(at, () => {
      const revision = ++epoch
      input = text
      shown = ''
      if (pending) pending.cancelled = true
      record(at, text ? 'Type ' + text : 'Clear field')
      if (!text) return
      pending = schedule(at + 250, () => {
        pending = null
        const request = ++issued
        record(at + 250, 'Send ' + text)
        if (reply <= at + 250) throw new Error('Reply before dispatch')
        schedule(reply, () => {
          const accept = [
            true,
            request === issued,
            revision === epoch
          ][guard]
          if (accept) shown = text
          record(reply, (accept ? 'Show ' : 'Ignore ') + text)
        })
      })
    })
  }
  while (queue.length) {
    queue.sort((a,b) => a.at-b.at)
    const task = queue.shift()
    if (!task.cancelled) task.run()
  }
  return { stale: log.some(e => e.stale), wrongEnd: shown !== input, log }
}
export function checkConstructor() {
  const other = Object.create(null)
  function Ticket() { return other }
  const fallback = Object.create(Ticket.prototype)
  const result = Ticket.call(fallback)
  const selected = result instanceof Object ? result : fallback
  return { nativeReturnsOther: new Ticket() === other, notesReturnOther: selected === other }
}
export const data = cases.map(([label, edits]) => ({
  label, edits, runs: guards.map((_,i) => replay(edits,i))
}))
export const summary = guards.map((guard,i) => ({
  guard, stale: data.filter(d=>d.runs[i].stale).length, wrongEnd: data.filter(d=>d.runs[i].wrongEnd).length
}))
if (typeof process !== 'undefined' && process.argv[1]?.endsWith('replay.mjs')) {
  console.log(JSON.stringify({constructorCheck:checkConstructor(),summary,data},null,2))
}
