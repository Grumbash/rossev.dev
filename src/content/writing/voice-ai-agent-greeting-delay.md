---
title: "Voice AI Greeting Delay After Pickup? Check When Playback Started"
category: ai
distribute: []
---
The easiest way to miss this bug is to answer the phone too quickly.

On outbound clinic calls at [Sully.ai](https://rossev.dev/cases/sully/), some patients picked up and heard up to 15 seconds of silence. The agent had already finished saying hello. From its side of the call, it was waiting for a reply.

If you have a silent call in front of you, put the answer event and the start of greeting playback on the same timeline. If playback began while the phone was ringing, a faster speech model could make the problem worse. It could finish the greeting even earlier.

## What I changed at Sully

The agent and the SIP participant could join the LiveKit room in either order. When the agent started first, it skipped the answer check. A call could still be ringing when playback began.

I changed the startup sequence to wait for the SIP participant to join and for the call status to become `active` before greeting the patient. People who picked up late heard the entire greeting. That eliminated the gap of up to 15 seconds caused by this race. Generating and delivering audio still takes time.

The [LiveKit SIP participant reference](https://docs.livekit.io/reference/telephony/sip-participant/) describes the call states. Check the direction of your call and the behavior of your provider. An answered call can also reach voicemail.

## How to measure the first audible greeting

I’d run a pair of outbound calls to a test handset. Pick up immediately on the first call. On the second, let it ring long enough for the greeting to finish if the agent starts early. Keep the prompt, voice and route the same.

For each call, use a test ID and collect these events on a shared clock. When the phone and server clocks differ, measure intervals locally or align them with a common marker before subtracting timestamps.

1. The SIP participant joins the room.
2. The outbound leg reports an answer.
3. The application requests the greeting and the first audio frame becomes available. Keep those times separate.
4. The player starts sending the greeting.
5. The first word is audible on the test phone. Write down the word you heard.

Measure from answer to the first audible word on the handset. Also keep the signed difference between playback start and answer. A negative value means playback started early. If the first word never arrives, record a missed greeting. Putting zero in that row would make your worst call look like your fastest one.

## Which interval explains the silence?

- **Playback starts before answer.** Check what happens when the agent joins first. Read the current call state as well as listening for changes, so an answer that already happened cannot slip past the listener.
- **The call is active but the greeting request starts late.** Check which startup task is still running. Look for an agent waiting for the caller to speak first.
- **The request starts promptly but the first frame is late.** Separate time spent generating text from speech synthesis. Try a fixed greeting on the same route to isolate text generation.
- **Frames leave the player on time but the phone is quiet.** Check the audio track, subscription and media route. A server log saying “played” cannot tell you which word reached the handset.

## What I’d test before shipping a fix

Run the following checks with both startup orders. A fixed sleep can hide the race on a fast pickup and still fail on a slow one.

- **Immediate and delayed pickup.** The listener hears the first word and the whole greeting exactly once.
- **Answer already active at startup.** The agent greets without waiting for a second state change.
- **Duplicate answer notification.** Playback stays single even if two handlers see the same answer.
- **Hangup while ringing.** Pending playback is cancelled. A late event cannot restart it.
- **No answer event.** The attempt ends within the configured timeout and leaves a reason the team can inspect.

Count missing, clipped and repeated greetings separately from timing successful calls. Compare the same pickup delays and routes before and after the change. A lower median among successful calls can hide every caller who missed the greeting.

## What to bring to a debugging session

A useful starting point is a short description of what the listener heard, whether pickup was immediate or delayed, and which timestamps you can collect. Leave out recordings, phone numbers, credentials and raw logs. With those details we can agree on one question to settle and the test your team will use to settle it.
