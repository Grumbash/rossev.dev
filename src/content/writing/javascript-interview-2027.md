---
title: "What would I ask in a JavaScript interview in 2027?"
category: leadership
distribute: []
---

I found a Google Doc called “Interview questions” in my Drive. One of the questions asks how JavaScript’s `new` operator works. The answer in the document has a bug.

I was going through the list trying to decide which questions I’d still ask someone who has a coding agent open. I ended up spending quite a bit of time on the possibility that the candidate could give me the right answer and I’d have the wrong one in front of me.

I used to teach JavaScript and React. I can easily imagine myself drawing the very same example on a whiteboard.

## When the answer key is wrong

The notes walk through what happens when you call a constructor. Create an instance, set up its prototype, run the function. If the function returns an object of its own, use that object. The last step is written roughly like this.

```js
return result instanceof Object ? result : instance
```

Try it with a dictionary that has no prototype.

```js
const dictionary = Object.create(null)
function Ticket() { return dictionary }

new Ticket() === dictionary    // true
dictionary instanceof Object   // false
```

The [constructor returns an object](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/new), so that’s what we get back. The [instanceof check](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof) looks for `Object.prototype` in its prototype chain. This particular object doesn’t have one.

I doubt I’d ever ask someone to remember that edge case in an interview. I would happily give them the snippet, tell them I think it works and let them check. If their agent comes up with the counterexample in ten seconds, fine. I’d ask them to show me what they ran and which line in my explanation they’d change.

That was a much more useful way to go through the rest of the document.

## How much of the list survived?

The file was created on December 26, 2019 and last edited in July 2023. I counted 47 entries in the version I have. Each nonempty text paragraph under a heading counts once, including follow-ups. The one about prototypes has enough material for half an interview on its own.

For this exercise, imagine I’m hiring a senior frontend engineer to work on an existing React application. They’ll have access to a coding agent on the job and they can use it in the interview.

![Of 47 entries, I’d keep 9 as discussion prompts, rewrite 22 as tasks and drop 16 for this role.](/articles/javascript-interview-2027/01-checklist.svg)

:::interactive{component="InterviewChecklist"}
:::

I’d keep the question about choosing between Flexbox and Grid. Give me a toolbar with a few filters and show me what happens when the labels get longer. We can have a perfectly good conversation about that without opening an editor.

I’d skip the bit about setting up a React project from scratch. I’m going to give the candidate a running application. On a team building developer tooling, I’d probably spend a good chunk of the interview on why a fresh install broke the build.

The interesting pile was the 22 rewrites. One of them asks when you’d use throttling or debouncing and how you’d implement both. For years I’d have been quite happy to see someone get the timer and closure right. Now I’d give them a search box where the debounce already works.

## What do we let the candidate use?

[CoderPad asked recruiters and hiring leads](https://coderpad.io/survey-reports/coderpad-state-of-tech-hiring-2026/) about their rules for AI during interviews and assessments. A candidate who hears “we allow AI” still has a very reasonable follow-up. Can I open my usual agent and give it the repo, or am I allowed to autocomplete a line?

![One in five respondents said it depends on the case. CoderPad’s 2026 survey covered roughly 650 people overall, including developers. The report doesn’t give a separate headcount for this question.](/articles/javascript-interview-2027/02-policies.svg)

There’s a practical reason to spell this out. [Canva described a round](https://www.canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews/) where engineers were expected to bring AI into an open-ended product problem. Meanwhile, [Tristan Hume at Anthropic](https://www.anthropic.com/research/AI-resistant-technical-evaluations) kept redesigning a performance engineering take-home because, within the time limit, a model could match his strongest applicants.

I can see myself doing either, depending on the job. For this one I’d send the candidate the repository, the tool policy and the grading criteria ahead of time. I’d offer a working environment with a model already paid for. If they prefer to use the browser debugger for the entire hour, that’s fine too.

## The ticket I’d give them

**Search occasionally shows results for something I’ve already deleted. Can we increase the debounce to 500 ms?**

I like this ticket because I’ve already suggested a fix. It would be very easy to spend the next ten minutes implementing it.

Here’s the detail I’d give anyone who asks what the screen should do. On every edit the list clears immediately. It can stay empty while we wait. Once a result appears, it has to belong to the current input. Clearing the field should leave it empty.

In the example, I type `rea` and pause. After 250 ms the app sends a request. At 400 ms I finish typing `react`. At 520 ms the first response arrives.

The field says `react`, but the most recent request is for `rea`. The app won’t send the new request for another 130 ms.

![At 520 ms the reply for “rea” passes a latest-request check. It stays on screen for 240 ms, until “react” returns at 760 ms.](/articles/javascript-interview-2027/03-timeline.svg)

:::interactive{component="SearchRaceSimulator"}
:::

Which bugs would I miss if my test only checked the screen after both replies came back? I put together a tiny JavaScript replay with a virtual clock. It runs the same six schedules against three versions of the search box.

- **Debounce only.** Wait 250 ms after an edit before sending. Display every response that comes back.
- **Latest request.** Use the same timer. Give each outgoing request a number and drop replies from earlier requests.
- **Latest edit.** Move the counter to the input handler. Every edit advances it, including an edit that clears the field. The timer carries that number into the request.

![Stale results appeared in 4, 2 and 0 of the six schedules. Checking only the final screen caught 2, 1 and 0 respectively.](/articles/javascript-interview-2027/04-replay.svg)

The middle column is the one I’d spend time on. A test that forces two replies to arrive in reverse order passes. So does the ordinary happy path. But if I clear the field while a request is in flight, there’s no next request to take its place. The old results can sit under an empty search box indefinitely.

Increasing the delay to 500 ms would actually make my first example pass. I’d finish typing before the first request left. Then I’d pause for a little longer and we’d be back where we started.

These are six hand-picked schedules, with one successful reply per request. The counts tell you what each test catches. They say nothing about how often people see the bug in production. The replay models the UI state after each event. A browser could skip painting a short-lived state. It also leaves out failed requests, caching and component unmounts.

## How I’d spend the hour

**First 10 minutes.** Reproduce the complaint together. If the candidate wants to know whether showing old results while loading is acceptable, we’ve already had a useful product discussion. I’d give everyone the same display rule before we go any further.

**Next 20 minutes.** Give them control of the response timing and let them work with the agent. I’d ask for a test that fails on the original code. If the agent solves the whole thing immediately, I’d ask the candidate to roll back just the fix and run that test again.

**Next 15 minutes.** Give everyone the same alternative patch that increments a counter when the request leaves. Ask them to review it. I’d want to hear what they think will be on screen at 520 ms before they press play. They can write the prediction down or point to the event on a timeline.

**Last 15 minutes.** Change the requirement. Product wants to leave the previous results visible, labelled with the query they belong to, until the new results arrive. Which test should now fail? Which old behaviour would still be a bug?

That last question is the one I’d have most fun with. Keeping already visible, correctly labelled results is quite different from letting a late response replace them. A candidate who deletes the stale-result assertion has made the suite green and left me with exactly the problem I started with.

## What would go in my interview notes?

Imagine two people submit the exact same three-line fix, generated by the same agent. One runs the existing tests and tells me they pass. The other shows me the test passing on the broken version too, then moves an assertion up by one event. I know which detail I’d want to remember in the hiring meeting. I also know I’d lose it if the only thing I kept was the final diff.

I’d record four things for each candidate, with a concrete example for each. Did they establish the display rule? Could they produce a failing trace? Did they predict the behaviour of the alternative patch? Could they adapt the test when the product decision changed?

For each one I’d mark what I saw independently, what took an interviewer hint and what we didn’t observe. Using the agent is part of the exercise. I’d also keep “we ran out of time” separate from “we tried this and it didn’t work”.

This is a proposal for the next round of interviews. Before I’d trust it, I’d try the ticket with engineers on the team and run the agent on its own as a baseline. If the agent handles every follow-up, that puts the burden back on me to explain what I learned about the person. Then I’d have two interviewers independently review the same practice sessions and compare the evidence they wrote down. If one rewards a polished explanation and the other rewards a failing test, I have work to do on my side of the table.

The old document has an answer for how to implement `new`. There’s no space next to it to write down what happens if the candidate proves me wrong. I’d quite like that space on the next one.

If you’ve changed how you interview engineers, I’m collecting examples for [Engineering Organizations in the Agentic Era](https://rossev.dev/research/engineering-organizations-in-the-agentic-era/). I’d be especially interested in a question you stopped asking and what convinced you to drop it.

## Data and method

The [47 decisions](https://rossev.dev/articles/javascript-interview-2027/checklist.csv) are my proposed edits for this role. I’ve paraphrased the topics in English and kept their order. The policy figures come from [CoderPad, pages 25 and 79–80](https://coderpad.io/wp-content/uploads/2026/02/coderpad-state-of-tech-hiring-2026.pdf#page=25). They describe reported policy. Neither the survey nor my replay measures how well an interview predicts performance on the job.

The [JavaScript file](https://rossev.dev/articles/javascript-interview-2027/replay.mjs) includes the constructor check and all six schedules. Run `node replay.mjs` to reproduce the [event log](https://rossev.dev/articles/javascript-interview-2027/results.json). Times are fixed so each run is directly comparable.
