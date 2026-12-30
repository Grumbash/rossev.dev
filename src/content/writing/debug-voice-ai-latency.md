---
title: "How to Debug Voice AI Latency in Production"
category: ai
distribute: []
---
A caller asks for an appointment. The agent answers two seconds later. Where did the two seconds go?

I start with two sounds on a test call. Mark the last syllable of the question and the first audible sound of the reply on the same handset recording. That gap is what the caller experienced. If the agent says “one moment” before looking up the appointment, mark a third point too, when it gives the actual answer. A fast acknowledgement can hide a slow lookup.

## Separate pickup from a slow reply

If nobody has said anything yet, start at the answer event. At [Sully.ai](https://rossev.dev/cases/sully/) I traced up to 15 seconds of silence to a greeting that could finish playing while the phone was ringing. The [LiveKit greeting checklist](https://rossev.dev/writing/voice-ai-agent-greeting-delay/) covers that race.

Once the conversation has started, the question changes. How long did the agent take to decide the caller had finished, and what happened next?

## Trace one turn from the handset back to the server

Use a test number and a scripted question with invented details. Give each turn a separate ID. Log the time when the application accepts the end of the turn, starts the lookup, receives its result, hands text to speech synthesis and sends the first audio frame. Record each event on the same monotonic clock within a process. Use a shared marker to align clocks across systems, or keep their intervals separate.

On a transcribed call, those first few hundred milliseconds can include both speech recognition and the wait to confirm the turn is over. In [LiveKit session traces](https://docs.livekit.io/reference/agents/session-traces/), check STT delay and EOT separately. A realtime turn without transcription shows a single turn detection interval instead. Compare the trace with what the phone played before blaming either stage.

Suppose the handset gap is 1,900 ms. On an aligned trace, the application accepts the end of the turn at 800 ms, receives the lookup result at 1,200 ms, submits text at 1,400 ms and sends audio at 1,650 ms. That leaves 250 ms before the phone plays it. These are illustrative timings for a sequential example. With streaming, two operations can overlap. Adding their durations would count part of the wait twice.

## Change one thing on the next call

- **A long wait before the turn closes.** Replay two phrases, one with a pause in the middle of a date. Check whether a shorter wait makes the agent interrupt the date.
- **A slow lookup.** Substitute a fixed result in a test environment. Keep the spoken reply identical. If the gap barely moves, check whether the lookup was running alongside other work.
- **A late first audio frame.** Feed the same sentence directly to the speech engine. Compare time to the first frame with time to the complete sentence.
- **Prompt audio on the server, silence on the phone.** Play a known clip over the same route and compare handset recordings. Keep the route fixed until you can reproduce the gap.

## Decide whether the change helped

Repeat the same mix of questions, pauses and routes before and after the change. Report the number of turns, median and slowest replies, interruptions and missing replies. Keep missing replies out of the latency distribution and visible in the failure count.

For an appointment lookup, I’d also check whether the agent read back the right date. A shorter wait is a poor trade if the caller has to correct it on the next turn.
