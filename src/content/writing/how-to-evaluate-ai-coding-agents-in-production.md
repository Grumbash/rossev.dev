---
title: "How to Evaluate AI Coding Agents in Production"
category: ai
distribute: []
---
The first time I checked the bill for a Sonnet evaluation at YAGNI, I found eleven model calls. Nine went to DeepSeek, one to GLM and one to Kimi.

I had a score for Sonnet.

That changed the order in which I evaluate coding agents. I start by tracing a single ticket from assignment to the decision a person made about the result. Then I replay old pull requests to find failures I can reproduce. Only a supervised trial on new work can tell me whether the team should give the agent more responsibility.

Here’s how I’d run that trial today, based on two things I worked on at [YAGNI](https://rossev.dev/cases/yagni/). One was a code review benchmark on five merged pull requests. The other was a cost analysis of 950 PRs across eight repositories. Neither measured how much time a team saved in production. That’s the part I’d design into the trial from day one.

## Start with a decision someone has to make

Suppose an agent already suggests review comments privately. Should it be allowed to post them directly on a teammate’s PR?

For a private suggestion, I’m happy to read several weak leads if one points me to an important bug. Publish those comments and the cost moves to the author. Now someone has to read them, decide which ones matter and explain why the rest can be ignored.

I’d write down the condition for changing that permission before testing a new model. In this example I’d want the reviewer to keep catching the defects we care about while reducing the time people spend sorting through comments. I’d leave merge permissions alone.

That decision determines what goes into the benchmark.

For a broader comparison of public benchmarks, see [YAGNI’s guide to choosing a test set](https://yagni.app/blog/coding-agent-benchmark/).

## Check which agent actually ran

Our evaluation requested Sonnet through a per-call setting. The router required an explicit workspace setting. The fallback behaved exactly as configured, and the evaluation used the requested model’s name on the result.

For the first ticket I’d put the requested model and the model that served each stage side by side. I’d also save the input file list, the version of the instructions, the tools available, the raw response and what finally reached the reviewer. Keep sensitive traces inside the team’s approved environment and redact secrets before replay.

In another run, Opus returned a valid review. It mentioned `{ db }` in its explanation before the JSON. Our parser started at the first opening brace in the prose and threw away the review.

Across fifteen runs each, we lost three Opus reviews and two Sonnet reviews. After fixes to parsing and tool instructions, both had zero errors in the rerun. Sonnet moved from second to first in that round.

I’d keep two counts. How often did the full system deliver a usable review? How good were the reviews that arrived? A dropped review counts against delivery. Keeping the raw response lets me [replay the exact turn that failed](https://rossev.dev/writing/read-logs-before-rewriting-harness/) before I spend money changing models.

## Give the reviewer a fair test

For [the review benchmark](https://rossev.dev/writing/benchmarking-review-models-on-our-own-prs/) I used five merged PRs from our own repository. We had eight reference findings between them. The agent ran through the actual review stages, including specialist reviewers and a final pass. Seven models completed the panel round. Each ran three times per PR.

I’d build a replay from the files available when review started. Keep the final fix and the human discussion out of the agent’s input. Give the evaluator a separate list of defects, their severity and the evidence for each one.

Then check a change where you expect silence. One of our five PRs had an empty reference list. A reviewer that said nothing on that PR earned full marks. That’s a useful control until you discover something missing from the list.

We also saw the opposite problem. Thirteen findings said tests were missing. The merged PR had a test file. Our replay had left it out.

Before I mark a reviewer wrong, I want to be able to open the same files it saw.

## What did 447 unmatched comments actually mean?

A reader asked me how many comments outside our answer key were real bugs. I’d already published the scores. I couldn’t answer.

I had a model check all 447 unmatched findings against the code. Here’s how it classified them.

- **338** correct but minor observations.
- **54** incorrect claims.
- **52** comments that were speculative, vague or repeated the diff.
- **3** duplicates of other findings.

The model found no additional defect that met the original bar. I checked only a few verdicts by hand. I’d want an independent human review of disputed and high-severity cases before relying on that conclusion.

Counting correct minor comments as hits moved the precision range from **0.11–0.28 to 0.73–0.92**. The reviewers produced exactly the same text.

For the decision about public comments, I’d ask the author to mark each suggestion they acted on and record time spent dismissing the rest. A technically correct comment can still be a poor use of a teammate’s afternoon.

Five PRs also leave a lot of room for chance. Qwen scored 55.4 with a run-to-run standard deviation of 6.3. Sonnet scored 54.1. I wouldn’t change a team’s default on that gap.

## Follow new tickets all the way to release

Before timing the first review, I’d ask a pilot customer to start a ticket without my help. Our [AI pilot checklist](https://rossev.dev/writing/whats-between-a-customer-and-monday/) covers who grants access, who can stop the agent and who approves the PR.

I’d start in shadow mode. The agent records its review privately. A human completes the usual review before seeing the agent’s output. A second person checks important disagreements while the change is still open.

That tells me what the agent might catch. To measure time saved, I’d run a second phase. Within each repository and type of work, randomly assign eligible tickets to the existing workflow or to a reviewer who can see the agent’s suggestions. Keep the same human approval rules in both groups.

Here’s the record I’d keep for each ticket.

1. **Assignment.** Repository, task type, risk, group and starting revision. Record the assignment even if the agent never starts.
2. **Delivery.** Did a usable result arrive before the human decision? Record retries, timeouts and fallback models.
3. **Human work.** Active review and repair minutes, comments acted on and changes sent back. Track time waiting in the queue separately.
4. **Outcome.** Merged, abandoned or still open. Record deployment time and any related rollback or follow-up fix during the next seven days.
5. **Cost.** Agent charges for every attempt, including failures. Keep human time and CI charges separate.

For an agent that writes code, I’d add one field. Did the author accept the patch as proposed, edit it, or replace it? If a person rewrites the patch and merges it, a dashboard that counts merges alone gives the agent a very good day.

## What a cheap PR can hide

In [our 950-PR cost analysis](https://rossev.dev/writing/what-one-pr-costs-us/), the median agent charge was **$0.61** and the 90th percentile was **$2.37**. Most tickets were small fixes. On a separate staging project, one ticket consumed **$54.82** over three sessions and 130 tool calls. The PR was still open when I wrote up the results.

A report that starts from merged PRs would have lost that entire bill.

I’d start from assigned tickets. For each group, report how many reached production, how many are still open and how many were abandoned. Divide all agent charges for the group by its merged PR count. If nothing merged, show the spend and zero merges. Give both groups the same follow-up time before comparing them.

## The comparison I’d take to a release meeting

Imagine two groups of 20 assigned tickets each. The usual workflow ships 16 changes and takes 240 minutes of active review. With the agent, the team ships 12 and spends 204 minutes reviewing. These are example numbers.

Review time fell 15%. Divide by shipped changes and the picture flips. The team spent **15 minutes per shipped change** in the first group and **17 minutes** in the second. Both totals include time spent on work that went nowhere.

I’d hold the rollout and look at the eight tickets that didn’t ship with the agent. If they’re waiting for a release train, I need a longer window. If authors are still answering review comments, I need to read those threads.

## Would I let the agent post the comment?

I’d start with one class of finding that a reviewer can verify quickly. A missing test is a good candidate only if the agent can see the tests. I’d require the comment to name the behavior at risk, the files inspected and a way to reproduce the gap.

If review time falls, important findings still reach the author and the follow-up window shows no new pattern of regressions, I’d let that class of comment through. I’d keep the rest private. A serious miss would send the change back to supervised review and give me another case to replay.

If I had an hour tomorrow, I’d pull up the last PR where an engineer ignored the agent. I’d ask the engineer what they saw, then open the exact input the agent received. In our case, the difference was a test file.
