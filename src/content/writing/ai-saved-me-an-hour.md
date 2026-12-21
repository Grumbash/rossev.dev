---
title: "AI Saved Me an Hour. Who Paid for It?"
category: ai
distribute: []
---

A team built a coding agent so product managers and designers could ship small UI changes without waiting for an engineer.

The agent worked. People went back to waiting for an engineer.

When I asked what had happened, the part that stuck with me was what the team still expected of the engineers. They had AI now. Surely those small changes should take them almost no time.

## Two clicks into the preview

The small requests had been stuck behind bigger problems in the engineering backlog. Now a designer or a PM could ask the agent for a change in chat. The agent would open a pull request. Every PR got a running copy of the app.

An engineer described opening one of those previews. A couple of clicks were enough to find a problem and send it back. As far as the engineer could tell, the person who'd asked for the change hadn't tried it.

The engineer would check the next version, too. In their experience the back-and-forth took longer than the old process. Eventually, in the part of the company they worked with, the designers and PMs mostly stopped using the tool for these requests.

![One team’s review loop. An engineer tried the preview, sent back the change and checked the next version.](/articles/ai-saved-me-an-hour/review-loop-en.svg)

The part I wish I'd asked about is the work that came with those two clicks. How long did it take to understand the request, figure out what was wrong, explain it to somebody else and come back to check the fix?

I have a good description of what the agent did. I don't have a time entry for any of that.

## A prototype changes the deadline

In another team, designers used coding agents to build working prototypes with the company's own components. Engineers used to get a design file. Now they got a repository.

You could click through the screens. There were automated tests. Some people looking at the demo thought the frontend was nearly ready to ship.

The engineers still had to connect it to the existing system. The person I interviewed described deadlines slipping and, in some cases, engineers working overtime to catch up.

![The demo showed working screens and tests. Engineers still had to connect the prototype to the existing system.](/articles/ai-saved-me-an-hour/prototype-en.svg)

I can't tell how much integration work the prototype added. Some of it would have been necessary either way. What changed was how much of that work looked finished to the people setting the deadline.

**A working prototype can change the estimate before it changes the cost.**

## When I'd happily let someone else do the checking

A third conversation gave me a useful counterexample. A designer requested a component change and checked it in a preview. Automated checks exercised the component and the app that used it. By the time the change reached the engineer who merged it, they were comfortable approving it without another inspection.

That engineer estimated that an update to a component had gone from roughly a month to about two days. The earlier estimate included time waiting for the work to be prioritised and picked up.

I'd be delighted to get those weeks back. I'd also like to know how many minutes the designer spent. A change can reach customers sooner even if it takes the team just as much work.

## How to save 135 minutes and spend 150

Here's a **made-up example**. Imagine the same small change, with the same acceptance criteria, delivered two different ways. Each row is one person's active time across the whole change, including the fixes. Waiting for someone to reply is tracked separately.

![Illustrative calculation. The engineer saves 135 minutes, four colleagues spend 150 extra and the team goes from 300 to 315.](/articles/ai-saved-me-an-hour/team-time-en.svg)

The engineer goes from 180 minutes to 45. That's a 75% reduction. The PM spends an extra 15 minutes, the designer 30, the senior engineer 60 and QA 45. Across the team, 300 minutes become 315. **Total effort goes up 5%.**

I can make the same project look excellent or expensive by changing whose calendar I look at.

For my next interviews I'm trying a simple calculation. I'm calling it the **Work Transfer Ratio**, or WTR.

**WTR = extra minutes across people whose time went up ÷ minutes saved across people whose time went down.**

Here that's 150 ÷ 135 = **1.11**. For every hour saved, about 67 minutes showed up elsewhere. At 1, total effort stays flat. Below 1 the team saves time. Above 1 it spends more. If nobody saves time, there's nothing to divide by. Report the extra minutes directly.

[Try the example with your own numbers](https://rossev.dev/articles/ai-saved-me-an-hour/). Change QA time after adoption from 75 to 45 minutes. The engineer still saves exactly the same amount. The team now saves 15 minutes.

There's a catch in the name. The ratio shows which people's hours changed. To establish that work actually moved, I'd have to follow a specific task across the handoff. Did the designer take over a check the engineer used to do? Did both run it this time? Did the team start testing something it had previously missed?

I'd make a different decision in each case.

## What I'd put in front of a CTO

I'd bring three numbers for comparable changes that passed the same quality bar.

- **Human effort.** How many active minutes did everyone spend, including the person who wrote the request and whoever handled rework?
- **Cost.** What did those minutes cost at each person's hourly rate, plus model and infrastructure usage?
- **Time to delivery.** How long did the customer wait from the original request to the moment they could use the change?

I'd happily spend an extra 15 minutes of team time to clear a two-week queue for a customer. I'd be more sceptical if the same 15 minutes landed on the only engineer who could approve a release.

## What the interviews support

I mapped 13 workflows from eight recorded customer discovery interviews. A single conversation could cover several workflows. In 10 I could identify specific things the agent did and things a person did. **None gave me a comparable before-and-after record of everyone's time.** I used AI to help organise the transcripts. The examples above are anonymised accounts. The numerical exercise is separate.

![I could map human and agent actions in 10 of 13 workflows. None had before-and-after time records for everyone.](/articles/ai-saved-me-an-hour/interviews-en.svg)

For the next round of [Engineering Organizations in the Agentic Era](https://rossev.dev/research/engineering-organizations-in-the-agentic-era/), I'd like to sit down with two people who worked on the same change.

I'd start with the engineer who saved an hour. Then I'd ask the person who got their work next to walk me through what they did.

I'd especially like to hear from the person who opened the preview twice.
