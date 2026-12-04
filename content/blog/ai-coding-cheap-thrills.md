---
title: 'Cheap thrills: what AI coding does to your expectations'
date: '2026-12-04'
description: "AI built me a working app in 20 minutes. It still couldn't make it good, help me understand it, or find users. What it did do was wreck my expectations."
status: 'public'
tags: ['AI', 'AI Coding', 'AI Slop', 'Indie Dev', 'Software Development']
---

I knew AI couldn't replace developers. At least not to the extent every other MNC and AI startup keeps claiming. We've all seen how that's going, right? Still, I wanted to try it for myself. So I bought a Claude Pro subscription and thought, why not? Let's see if this thing can actually build me an app.

I gave it four or five lines. I can't even call that a prompt. It was a short description of the app: roughly what it should look like and how it should work. Nothing about the complexities, the features, or how any of it should work under the hood.

It filled in the blanks on its own. It had seen enough similar apps to guess the rest. Fifteen, maybe twenty minutes later, it had the simulator running on my Mac and was basically telling me:

> Look, the app is working.

It had written the code, written the tests, booted the simulator, and was now asking me to cross-check it. I honestly couldn't believe it.

Then I actually played with the app, and it didn't take long to see it was shit.

That gap, between "it works" and "it's good", is what this post is about. AI made building cheap. It didn't make anything else cheaper: not quality, not understanding your own code, and definitely not getting anyone to care. Worse, all that speed inflates your expectations. So when the app fails, it hurts more and teaches you less.

## _Working_ is not the same as _good_

My first instinct was to brush it off. Of course it's shit, AI made it. But I was still impressed by the speed, so I went through it properly.

Every screen. The core loop. The UI and UX. How it had decided to structure the files and the logic. Sure, it was working. It wasn't crashing every other second. But whatever it was doing, it wasn't doing it well. I kept making mental notes. "I can improve this." "This needs work." "Why would you even do it like this?"

Soon enough I was sitting with a pen and paper, writing every point down. The list kept growing. Way too many things needed fixing before this app was worthy of the App Store, or even of beta testers.

That's when it hit me. This list was now my to-do list. And it was going to take a long time to refine this AI slop into something publishable, actually usable, and with the quality I want [my apps](/projects) to have.

Look at who wrote that list, though. Not the AI. The AI thought it was done. Every item on that list came from years of shipping apps and knowing what "finished" actually looks like. That judgment is the real job, and it's the one part AI didn't do for me.

And no, I'm not talking about AI from 2022, back when it could barely do anything. This is 2026. A new "most advanced model yet" drops almost every month, each one claiming it can do this and that, even [solve decades-old maths problems](https://techcrunch.com/2026/05/20/openai-claims-it-solved-an-80-year-old-math-problem-for-real-this-time/). Sometimes even correctly. And it still can't build a basic app well enough.

To its credit, if a task is small, quick and properly contained, AI will handle it. Ask it to build a game, an app, or fix a large codebase, and it chokes. Then it tells you, very confidently, that it fixed everything.

Maybe the crash does go away. But the fix is so hacky and unconventional that you're left biting your nails, wondering whether you can trust any of it.

The usual comeback is that I'm prompting it wrong. Some people claim they one-shot entire games with a detailed enough prompt. Sure. But do you really want to be that person, spending hours or days crafting the perfect prompt so the AI can build it for you? Even then it won't be perfect. It'll just be soulless.

## The friction used to be the filter

Before all this, building something cost you. A prototype took weeks. Even a mockup took days. So you thought first. You weighed the idea, poked holes in it, and most of the time you killed it before writing a single line. The ones that survived were the ones you actually believed in.

That cost was annoying, but it was doing a job. It was a filter.

Now the prototype exists before the thinking does. In five minutes there's a working app in front of you, and it probably looks better than anything you'd have designed yourself. That's exactly the problem. It looks so neat and clean that you start believing in it. Maybe this idea is actually good. Maybe I should just go with it.

You stop thinking and start expecting. You expect this app to blow everyone away. It doesn't. And now you've spent weeks on an idea you'd have killed in an afternoon if building it hadn't been so cheap.

The "fail fast" crowd will say this is great. More shots at goal, right? I don't buy it. A working prototype isn't validation. Validation is people wanting the thing badly enough to use it or pay for it, and no AI can generate that for you. You're not failing fast. You're failing early, before you've learned anything, and stacking up dead projects quicker than ever.

## You become a stranger in your own codebase

To be fair, AI can go through a codebase and understand it way quicker than you ever would. It can fix things, build things, run things for you. That part is real.

But you can't hand it everything and call it a day. You can't blindly trust what it did and push it to the App Store. Not even close.

You'll still need round after round over that code, which means you'll end up back in the codebase. Except now it isn't your code. Before you can change anything, you first have to understand code you never wrote, and that takes way longer than if you'd written it yourself.

Or, worse, you find the issue and ask the AI to fix it. Then the next one. Then the next. Every round, you drift further from your own app. You knew how to code when you started. Now you have no idea how your app actually works.

It feels easier, and that's the trap. It turns into a cycle that slowly makes you dumb enough to never touch code on your own again, in any codebase. Soon you're letting it loose on your older projects too. New features, old support tickets, all of it.

This worries me most for new developers. A lot of them are scared to get into this field because they keep hearing AI will take the jobs. So they lean on it completely and "go with the flow". They never build the understanding that would let them spot what's wrong. That pen-and-paper list I wrote? They wouldn't be able to write it. I genuinely think that's the worst thing that can happen to someone trying to become a software engineer.

## Nobody cares that you built it

There's something else AI took away. Building in public used to work. People shared their process, their progress, their struggles, and that alone could get people interested in what they were making.

Now nobody's impressed. Writing code isn't impressive anymore. Any idiot can believe they can write code, and they can go from a blank project to a working app in the blink of an eye.

So you share your build, and what people see is this: you prompted an agent, and here's another generic app in an already overcrowded category. "But here's what I did uniquely!" Right. Everyone says that.

## The bottleneck moved to marketing

Say the app does get built. Maybe AI wrote most of it, maybe you were properly involved too. Either way, something that would've taken months is ready in weeks. Now comes the part that actually decides whether it lives or dies: marketing.

And that part, you start from scratch. AI can't carry you here, or at least nowhere near as well as it carries the coding.

If anything, selling an app has got more expensive. When everyone can ship, everything is noise. The only way through seems to be shoving your app down people's throats with ads, or spamming every social platform that exists. And you didn't even enjoy building it, because you barely did.

If you suck at marketing, it doesn't matter who built your app, or how fast. It's going to fail.

## It hurts more and teaches you nothing

This is where it all adds up. While AI was building your app at that speed, your expectations went through the roof. If it's coming together this quickly, surely it's going to work.

It doesn't work like that.

When you build something yourself and it fails, you at least walk away with something. You learned some concepts. You can proudly call that codebase yours. I keep a [graveyard](/graveyard) of my own dead projects on this site, and every one of them taught me something.

An AI failure teaches you nothing. You didn't learn how it was built. You didn't validate the idea. You didn't get any better at selling. You were just handed a failure way too soon, while your expectations were way too high. And that's what hurts the most.

## Use it, but don't let it think for you

I'm not saying stop using AI. I use it. But this is where I've landed:

- **Decide before you prompt.** Would you still build this idea if it took three months? If not, a 20-minute version doesn't make it a better idea.
- **Keep it on contained tasks.** A function, a screen, a bug you already understand. Not your whole app.
- **If you can't explain the code, don't ship it.** Review everything it writes like it's a stranger's pull request.
- **Spend the time you saved on getting users.** Building got faster. Selling didn't. Put the hours where they're actually needed.

AI will keep telling you, "Look, the app is working." Fine. Working was never the hard part.
