---
title: I Asked Four Engineers about the Future of the Developer
date: 2026-12-08T09:00:00.000+01:00
image: https://res.cloudinary.com/dljslvfla/image/upload/c_fill,h_720,w_1280/v1796903242/RDB2026_233_DSC08883_mesosn.jpg
excerpt: I led a discussion on the future of the developer at React Day Berlin
  and the AI Coding Summit. It produced four tensions and no cookie-cutter
  recipe. AI made the technical half of software cheaper and faster. The social
  half takes as long as it always did.
---

On Friday, 4 December I led a discussion called _The Future of the Developer: Craft and Competence in the Age of AI_, a joint session of [React Day Berlin](https://reactday.berlin/) and the [AI Coding Summit](https://aicodingsummit.com/berlin/). I opened by saying that I hope most of us are developers and most of us want to have a future. So we should discuss it.

<figure class="align-right portrait">
  <img src="https://res.cloudinary.com/dljslvfla/image/upload/c_auto,g_north_west,h_1280,w_720/v1796904017/RDB2026_120_DSC01525_dysbgi.jpg" alt="Discussion Room banner showing the schedule for The Future of the Developer session">
  <figcaption>The Discussion Room banner outside</figcaption>
</figure>

With me:

- [Mark Erikson](https://www.linkedin.com/in/markerikson/), Redux maintainer and engineer at Replay.io
- [Scott Batson](https://www.linkedin.com/in/scott-batson/), Staff Engineer and Web Guild Lead at Medium
- [Julia Kordick](https://www.linkedin.com/in/julia-kordick/), Global Black Belt at Microsoft
- [Violina Popova](https://www.linkedin.com/in/violipopova/), software developer at ClipMyHorse.TV

What follows is my selection: the parts I liked, with my own view on top. Blame me for the framing and credit them for the quotes.

The discussion produced four tensions and no cookie-cutter recipe (sorry, not sorry).

**I believe software is sociotechnical. AI made the technical half cheaper and faster. The social half takes as long as it always did. It is also the complex half: what works for one team cannot simply be copied to the next.**

## Craft and outcome

Mark has been programming for over twenty years. He learned in the era of code katas and clean architecture, and before what he calls his AI conversion he felt that ‘all that experience and knowledge and craft was being thrown away’. Today he finds ‘some amount of craft in how we use AI’, in a different form. One belief survived the conversion:

> ‘Programming is really about building a mental model and understanding of the codebase, the system, the business concepts, and how they fit together.’
>
> **Mark Erikson**

Scott had the same crisis while on parental leave, then came back ‘busier than ever’. What changed him were his own pull request reviews. He kept telling colleagues to fix things like a `useEffect` dependency array, until he asked himself:

> ‘Is the feature better because I made you do that? I can’t prove that it’s better.’
>
> **Scott Batson**

<figure class="align-center">
  <img src="https://res.cloudinary.com/dljslvfla/image/upload/t_Thumb/v1796904084/RDB2026_228_DSC08875_j6ocxy.jpg" alt="Speakers seated around a table surrounded by a circle of attendees in the discussion room">
  <figcaption>The discussion room at React Day Berlin and the AI Coding Summit.</figcaption>
</figure>

He now goes by advice a senior engineer gave him early in his career: ‘the best thing a feature can be is done’.

Violina needed one sentence:

> ‘Of course I care about the code, but I no longer write the code.’
>
> **Violina Popova**

She builds the systems that verify what the agents produce.

So yes, the craft is still there. Julia asks organisations what it consists of now:

> ‘When we stop caring about the code, what else are the things that we need to care about?’
>
> **Julia Kordick**

Her list:

- users
- security
- compliance
- being auditable

I’d like to note, that every item on that list is an agreement between people.

## Velocity and cognitive load

Agents scale. My head does not (I checked).

Scott tried anyway.

> ‘I can write code 10 times as fast, I should work on 10 times as many things. And then I just burnt out 10 times faster.’
>
> **Scott Batson**

Scott, Mark and Violina limit themselves on purpose, and so do I:

| Who     | Limit                       | In our words                                                                     |
| ------- | --------------------------- | -------------------------------------------------------------------------------- |
| Scott   | two tracks                  | ‘contextually I cannot think of that many features’                              |
| Mark    | three to five chat sessions | ‘about the limit that I can juggle in my head’                                   |
| Violina | two projects                | ‘at the end I have to verify everything’                                         |
| Me      | two main tasks              | ‘the burner method: front burner, back burner, and the rest in the kitchen sink’ |

Four people, four limits. None of us got past five but each of us found ours by trying.

Scott then described his day:

1. **By day** he gathers context: meetings, Slack threads, notes.
2. **At night** the computer runs on those notes.
3. **In the morning** he has twelve PRs.

His summary: ‘The hardest part has been understanding the context and what to ship.’

The technical work runs overnight without him. The social work fills his day, and he likes it: ‘I get to talk to my awesome coworkers and build relationships.’

## FOMO and metrics

Julia believes FOMO in organisations ‘is driven by executives mostly’. A CTO reads on X that PRs are dead and asks you to reorganise so that yours die too. She sees engineering leads as a _Bollwerk_ (German for the last line of defence) whose answer goes:

> ‘Are you f\*\*\*ing crazy? We need these PRs to check the following things that add value for our customers.’
>
> **Julia Kordick**

For some team with some harness, dropping PRs may be a sound decision. Copying it is a different decision.

<figure class="align-left">
  <img src="https://res.cloudinary.com/dljslvfla/image/upload/t_Thumb/v1796904039/RDB2026_226_DSC01702_ddcphx.jpg" alt="Scott Batson speaking alongside Violina Popova, Robin Pokorny, and Julia Kordick">
  <figcaption>Left to right: Scott Batson, Julia Kordick, me, and Violina Popova.</figcaption>
</figure>

[Cynefin](https://thecynefin.co/about-us/about-cynefin-framework/) explains why. The framework sorts problems by how clearly cause leads to effect. Where the link is obvious, best practice exists. An engineering organisation is a complex problem: you only learn what works by trying it, or in Cynefin terms you **probe, sense and respond**. A practice copied from another company arrives without the context that made it work there.

The same goes for measuring. Every day someone asks Julia how to measure success with AI. She asks back:

> ‘How have you measured success in your engineering organisation before?’
>
> **Julia Kordick**

Then comes what she calls ‘this awful silence’.

Her advice is to do the developer productivity work first, so that teams ‘actually know what they build’. It sounds less exciting than an agent factory and it starts with people agreeing on what good means for them.

## The junior paradox

Julia put the problem precisely:

> ‘If a junior engineer prompts well, the junior engineer could produce a staff engineer’s result. Theoretically. But the person does not understand if this is a good result, and why.’
>
> **Julia Kordick**

Scott expects that ‘staff-level thinking is coming down a few levels’. I agree, I wrote about it in [AI Made Every Developer a Tech Lead. Now What?](https://robinpokorny.com/blog/ai-made-every-developer-a-tech-lead-now-what/) Still, I pushed back on stage. We didn’t have a full room of staff engineers before AI either. Getting there is still tricky.

Violina gave me the paradox within two minutes:

- ‘Sadly, we don’t hire juniors for now.’
- ‘Juniors are in a really good position.’

I asked whether she was sure about the second. She was. Her reason is that juniors are AI-native. They skip the days of writing one feature and the week of review comments the rest of us went through.

> ‘Now everything is automated, it’s really fast, and they can spend the time to learn.’
>
> **Violina Popova**

They can ask the AI why it chose an approach and what a senior would do instead.

That is the opposite of Julia’s worry. I think both are right: the AI can explain its choices, but only to someone who knows to ask.

I believe both of her sentences. Yet a junior who is not hired has nowhere to do that learning.

Julia has seen two organisations answer this in opposite ways:

- One **banned AI for juniors**. They write code ‘the hard way’ and see AI only when pair programming with a peer who has access.
- The other **lets juniors use AI**. The time seniors once spent on the pull request goes to a conversation: ‘You explain to me how you prompted it, what was your way of thinking.’

Opposite decisions, and Julia saw each one work in its own organisation. In both, the senior’s attention goes to the junior before the junior’s code. As Julia said, ‘as long as this works for you, it’s probably fine’.

## Zero recipes

<figure class="align-right">
  <img src="https://res.cloudinary.com/dljslvfla/image/upload/t_Thumb/v1796904030/RDB2026_189_DSC01639_saf2dc.jpg" alt="Mark Erikson gesturing while speaking during the discussion">
  <figcaption>Mark Erikson sharing his perspective during the discussion.</figcaption>
</figure>

In [the tech lead post](https://robinpokorny.com/blog/ai-made-every-developer-a-tech-lead-now-what/) I used Michael Plöd’s delegation grid: how far you delegate to AI depends on how complex the task is and how core it is to your business.

I now think the same about PRs, parallel agents and growing juniors. **No recipe transfers from another company, so each team has to find its own answer. It finds it by talking, which is the part AI did not speed up.**

Mark’s career advice fits here: ask ‘how well can you learn, how well can you adapt’. Julia closed the discussion by saying that ‘being wrong is a good thing’, because you learn from it. Both describe probe, sense, respond.

Code got cheap. Talking to each other did not.
