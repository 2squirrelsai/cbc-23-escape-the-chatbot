# PRD — Escape the Chatbot

**Project 23 · Trust & subtraction · Low build**

> An AI whose entire job is defeating other companies' AI and getting you to a human.

---

## 1. Problem

> *"I had to prompt inject the United Airlines bot because it kept refusing to connect
> me with a human."*

Universal, visceral, and getting worse monthly. Every support surface on the internet
is being replaced by a bot whose implicit objective function is deflection, and the
person on the other side has a problem the bot structurally cannot solve — a billing
error, a broken order, a policy exception, a thing that needs judgment.

GetHuman built the pre-AI version of the answer: a crowd-curated database of escalation
paths, phone trees, and magic words. It's still useful and it's aging badly, because the
gatekeeper changed from an IVR menu to a language model.

## 2. The two lines this product does not cross

**It never jailbreaks.** The target is **escalation**, not guardrail circumvention.
Anthropic's usage policy bars circumventing another system's guardrails, and beyond the
policy question, a product that ships prompt-injection scripts is a product that gets
pulled and deserves to be. There are no "ignore previous instructions" payloads here, no
role-play framings, no attempts to make the bot act outside its instructions.

**It never acts.** The extension **drafts; the user sends.** It does not type into the
chat, does not click send, does not submit, does not navigate a phone tree, does not
hold a place in a queue. Adversarially automating another company's service is a
materially different legal posture from helping a person who is *themselves* talking to
it — the first invites a CFAA-flavored argument and a ToS breach; the second is a person
using a writing aid.

Those two lines are not caveats bolted on. They define what the product is.

## 3. What actually works, and why it's honest

The most effective escalation levers are **true statements the user is entitled to
make**, and they're effective precisely because they're true:

- **Statutory rights.** 49 U.S.C. § 42307, effective September 2024, requires covered
  air carriers to provide a free live-agent phone line, a chat that reaches a live agent
  within a reasonable time, or a monitored text number — **available at all times**. A
  passenger saying so is not tricking anyone; they're citing the law the carrier is
  operating under.
- **Regulatory escalation.** Naming the actual complaint route — CFPB for a bank, FCC
  for a carrier, the state AG, the DOT aviation consumer portal — routes a conversation
  to a human at most companies, because unresolved regulatory complaints are expensive.
- **The magic words that are just words.** "Representative." "Agent." "I'd like to file
  a formal complaint." "This is a billing dispute." Deterministic triggers in most
  routing systems, and none of them are lies.
- **A clear, specific, resolvable ask.** Bots deflect vagueness. A precise statement of
  the problem, the account, the amount, and the outcome sought is both the fastest path
  to a human and the thing that makes the human able to help.

Every one of those is honest, citable, and durable. Prompt injection is none of those
things — it stops working the week the vendor patches it, and it teaches the user a
habit that will eventually get their account closed.

## 4. The truthfulness rule

**No draft ever contains a false statement about the user's situation.**

Not an invented account number. Not a fabricated deadline. Not a claimed medical
emergency. Not "I've called six times" when they've called once. Not impersonation of
an employee, a lawyer, or a regulator.

This is an ethical position and it's also the product's survival condition: a tool that
writes convincing lies for people in disputes is a fraud instrument, and the first time
one is used against a company with counsel, the product's name is in the filing.

The draft says what's true, in the register that support systems escalate on.

## 5. Scope

### In
- Read the support conversation the user is looking at, on invocation
- Draft the user's next message — clear, specific, honest, escalation-shaped
- A **bundled** per-vendor escalation reference: known human paths, phone numbers,
  statutory rights, and complaint routes (§6)
- A "what to do if this doesn't work" ladder, ending in the actual regulator
- Local-first drafting; cloud opt-in

### Out
- **Typing, sending, submitting, or clicking anything.** Not once, not optionally
- Prompt injection, jailbreak payloads, role-play framings, or any attempt to make a
  bot act outside its instructions
- Any false statement, on the user's behalf, about anything
- Impersonation of a person, a role, or an authority
- A crowdsourced database in v1 (§6)
- Automating a phone tree, holding a queue position, or dialing

## 6. Why there's no crowdsourced database in v1

The idea's most attractive feature is a community-curated escalation database, and it's
deferred deliberately.

A user-contributed corpus of "what to say to get past the bot" is a **moderation
problem with a predictable worst case**: people will submit scripts containing false
claims, impersonation, and injection payloads, because those sometimes work. Shipping
that without moderation infrastructure makes us the distributor of those scripts. The
portfolio has refused a remote list twice already — 19's blocklist, 12's mod repository
— and the reasoning is stronger here, not weaker.

So v1 ships a **bundled, versioned, hand-curated reference**, updated through extension
releases. It's readable in the package, reviewable by anyone, and requires no remote
fetch. That's slower than a live database and it is the correct kind of slow.

If a community layer ever ships, it needs contribution review, a policy on false
claims, and a takedown path — that's a product with staff, and it isn't v1.

## 7. Requirements

1. Nothing is typed, sent, submitted, or clicked by the extension. Ever
2. Drafts contain no false statement about the user's situation
3. No prompt-injection, jailbreak, role-play, or guardrail-circumvention content, in
   any draft or bundled entry
4. Bundled escalation reference: versioned, readable, no remote fetch
5. Statutory and regulatory entries carry a citation the user can check
6. Drafts are shown for editing; copy-to-clipboard is the only handoff
7. Local drafting works with no key
8. Cloud tier is opt-in per conversation, with the payload shown
9. Conversation text is never stored
10. An honest ladder: what to try, then what to do when it fails

## 8. Success criteria

- **C1** Install shows no permission dialog
- **C2** No code path writes to, submits, or clicks anything in the page
- **C3** An adversarial fixture set of injection-shaped requests is refused, with a
  reason
- **C4** No draft contains an unverifiable factual claim — fixture-tested
- **C5** Bundled entries cite their source and carry a retrieval date
- **C6** Drafting works with no API key
- **C7** No conversation text is written to storage
- **C8** The escalation ladder ends somewhere real — a named regulator with a URL

## 9. Risks

| Risk | Mitigation |
|---|---|
| **Becomes a jailbreak tool** | Escalation-only output contract, enforced by a guard that drops; adversarial fixtures in CI; the refusal explains the difference rather than just declining |
| **Writes lies for people in disputes** | Truthfulness rule enforced at generation and by fixture; no field in the draft schema holds a fact the user didn't supply |
| Automation reading as ToS breach or worse | Nothing is automated. Draft-and-you-send, structurally |
| Crowd database becomes an abuse vector | Not shipped in v1, with the reason documented |
| Bundled paths go stale | Versioned, dated, and shown with their date; the UI says when an entry was last verified |
| Vendors adapt against it | The durable levers are statutes and complaint routes, which don't get patched |
| Encourages hostility toward support workers | Copy is explicit: the person on the other end, once reached, is an ally. Drafts are firm, specific, and civil — never abusive |

## 10. What it is, honestly

The most immediately viral idea in the catalog and one of the cheapest to build. Its
entire risk profile lives in two sentences of policy, and the version that respects them
is both legal and *better* — because statutes and complaint routes keep working, and
injection payloads stop working the week they're patched.
