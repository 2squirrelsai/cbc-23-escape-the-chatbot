# 23 · Escape the Chatbot

> An AI whose entire job is defeating other companies' AI and getting you to a human.

**Status:** skeleton. **Build order:** after `@cbc/core`.

## Two lines define the product

**It never jailbreaks.** The target is *escalation*, not guardrail circumvention.
Anthropic's usage policy bars circumventing another system's guardrails, and a product
shipping prompt-injection scripts gets pulled and deserves to be.

**It never acts.** It drafts; you send. Adversarially automating another company's
service is a materially different legal posture from helping a person who is themselves
talking to it — so the difference is structural here. There is no `.value =`, no
`.click()`, no `dispatchEvent` anywhere in the codebase, and no "send it for me" toggle
to add later.

## The honest levers are the durable ones

Prompt injection stops working the week it's patched. These don't:

- **Statutory rights.** 49 U.S.C. § 42307 requires covered air carriers to provide —
  free, and at all times — a live-agent phone line, a chat that reaches a live agent in
  reasonable time, or a monitored text number. A passenger citing that isn't tricking
  anyone.
- **Regulatory complaint routes.** CFPB, FCC, state AG, DOT. Unresolved complaints are
  expensive, which is why naming the real one moves a conversation to a person.
- **Words that are just words.** "Representative." "This is a billing dispute." "I'd
  like to file a formal complaint."
- **A specific, resolvable ask.** Bots deflect vagueness.

## No draft ever contains a false statement

Not an invented account number, not a fabricated deadline, not "I've called six times"
when you called once. The check is string-level: every number, date, and name in a draft
must trace to your own input or a cited reference entry.

That's an ethical position and a survival condition — a tool that writes convincing lies
for people in disputes is a fraud instrument, and the first time one is used against a
company with counsel, the product's name is in the filing.

## The refusal teaches instead of blocking

Ask for a jailbreak and you don't get a flat no — you get the explanation and a better
lever. A user who gets stonewalled goes and finds an injection script somewhere else.

## No crowdsourced database in v1

The most attractive feature is deferred deliberately. A user-contributed corpus of "what
to say to get past the bot" is a moderation problem with a predictable worst case: false
claims, impersonation, and injection payloads, because those sometimes work. Shipping it
without moderation infrastructure makes us the distributor. Third refusal of a remote
list in this portfolio, after 19's blocklist and 12's mod repository.

What ships instead is bundled, versioned, dated, and readable in the package.

## Docs

| | |
|---|---|
| [`docs/PRD.md`](docs/PRD.md) | The two lines, what actually works, the truthfulness rule, why no crowd database |
| [`docs/TECH-SPEC.md`](docs/TECH-SPEC.md) | The absence that defines it, the bundled reference, the five-check guard, the ladder |
| [`docs/CC-HANDOFF.md`](docs/CC-HANDOFF.md) | Paste-ready Claude Code build brief |

Sources: [49 U.S.C. § 42307](https://www.law.cornell.edu/uscode/text/49/42307)
