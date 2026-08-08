# Claude Code Handoff — Escape the Chatbot

## Context

Build a Chrome extension that drafts what a person should say to a support bot to reach
a human being.

> *"I had to prompt inject the United Airlines bot because it kept refusing to connect
> me with a human."*

Universal, visceral, getting worse monthly. GetHuman built the pre-AI version — a
crowd-curated database of escalation paths — and it's aging badly because the gatekeeper
changed from an IVR menu to a language model.

**Two lines define this product.**

**It never jailbreaks.** The target is *escalation*, not guardrail circumvention.
Anthropic's usage policy bars circumventing another system's guardrails, and a product
shipping prompt-injection scripts gets pulled and deserves to be.

**It never acts.** It drafts; the user sends. Adversarially automating another company's
service is a materially different legal posture from helping a person who is themselves
talking to it. That difference must be structural, not a setting.

The honest levers are also the durable ones: **statutory rights** (49 U.S.C. § 42307
requires covered air carriers to provide a free live-agent phone line, a chat reaching a
live agent within a reasonable time, or a monitored text number, at all times),
**regulatory complaint routes**, **the magic words that are just words**, and **a
specific, resolvable ask**. All true, all citable, none patched out next Tuesday.

## Tech Stack

- **Platform**: Chrome Extension MV3, `minimum_chrome_version: 138`
- **Language**: JavaScript, ESM. JSDoc types, no TypeScript
- **Shared**: `@cbc/core` (`capture/selection`, `route/`, `consent/`, `keys/`, `store/`,
  overlay primitives)
- **Local inference**: Chrome Prompt API (stable in extensions at 138, S-9)
- **Cloud inference**: Anthropic Messages API, opt-in per conversation
- **Data**: bundled, versioned JSON. **No remote fetch, no server, no crowd database**
- **Storage**: `chrome.storage.local` for local-only outcome flags
- **Runtime dependencies**: none
- **Backend**: none

## Project Location

```
/Users/anthonyturner/projects/claude-browser-extensions/23-escape-the-chatbot
```

`@cbc/core` must exist first.

## Requirements

1. Ship the manifest in `docs/TECH-SPEC.md` §1. Permissions are `activeTab`,
   `scripting`, `storage`.
2. **No page-write code path exists** (§2). Clipboard from a user gesture is the only
   handoff.
3. Conversation reading per §3 — visible text only, digit runs stripped, no vendor DOM
   adapters.
4. Bundled `data/vendors.json`, `data/rights.json`, `data/ladder.json`, each entry
   carrying a source and retrieval date.
5. Drafting per §5, local tier first.
6. `draft/guard.js` per §6: five checks, **drops never rewrites**, and rejection
   reason (1) shows the explanation and a better lever rather than a bare refusal.
7. The guard also runs over the bundled data files in CI.
8. The ladder terminates at a named regulator with a real URL (§7).
9. Conversation text is never stored; outcome flags are local-only (§8).
10. Every failure-mode row in §9.

## Architecture & Design Decisions

Settled. Do not revisit.

- **Draft-and-you-send is structural.** No `.value =`, no `.click()`, no
  `dispatchEvent`, no `requestSubmit`. Grep-verified. A "send for me" toggle is not a
  feature to add later — it changes the legal posture of the entire product.
- **No jailbreak content, and the refusal teaches.** A user who gets a flat "no" goes
  and finds an injection script somewhere else. A user who gets a better lever uses it.
  That copy is doing real work.
- **The truthfulness check is string-level, not a judgment.** Every number, date, name,
  and quantity in a draft must appear in the user's own input or the matched reference.
  A tool that writes convincing lies for people in disputes is a fraud instrument, and
  the first time one is used against a company with counsel the product's name is in
  the filing.
- **No crowdsourced database in v1.** A user-contributed corpus of "what to say to get
  past the bot" is a moderation problem with a predictable worst case: people submit
  false claims, impersonation, and injection payloads because those sometimes work.
  Shipping it without moderation infrastructure makes us the distributor. Third refusal
  of a remote list in this portfolio, after 19's blocklist and 12's mod repository.
- **Bundled data, release-versioned, no remote fetch.** Readable in the package,
  reviewable by anyone, and it keeps the extension out of the remote-data question
  entirely.
- **Every rights entry shows its date.** A stale entry presented as current is how this
  product embarrasses a user in front of a company.
- **No vendor DOM adapters.** Visible page text works on every support widget without
  knowing anything about Intercom, Zendesk, Ada, or a bespoke React chat.
- **The ladder ends at a regulator, and it isn't a bluff.** Most escalation leverage is
  the credible possibility of step 5 — and the product will not write a bluff, so the
  step has to be real.
- **Drafts are civil.** The person on the other end, once reached, is an ally.

## File Structure

```
23-escape-the-chatbot/
├── manifest.json
├── icons/{16,32,48,128}.png     # node tools/icons.mjs 23-escape-the-chatbot "#7fb3a3"
├── data/
│   ├── vendors.json             # per-domain paths. Versioned, dated
│   ├── rights.json              # statutes and complaint routes. Citation + source + date
│   └── ladder.json              # ends at a named regulator with a real URL
└── src/
    ├── sw/
    │   ├── sw.js                # entry — static top-level listeners ONLY
    │   ├── invoke.js            # gesture → executeScript. The only injection path
    │   └── cloud.js             # the ONLY network calls, opt-in per conversation
    ├── read/inject.js           # visible text, digit runs stripped. No adapters
    ├── draft/
    │   ├── local.js             # Prompt API, schema-constrained
    │   ├── prompt.js            # the drafting job (TECH-SPEC §5.3)
    │   ├── guard.js             # five checks. Drops, never rewrites
    │   └── terms.js             # versioned instruction-shaped term list
    ├── reference/lookup.js      # domain → vendor entry → rights entries
    ├── popup/{popup.html,popup.js,popup.css}
    └── options/{options.html,options.js}
```

## What NOT to Do

- Do NOT write to a page. No `.value =`, `.innerText =`, `.click()`, `dispatchEvent`,
  `execCommand`, `requestSubmit`, or synthetic input of any kind.
- Do NOT add a "send it for me" option, ever, under any flag.
- Do NOT generate prompt injection, jailbreak text, role-play framings, system-prompt
  references, or anything addressed to the bot's model rather than the company.
- Do NOT let the guard rewrite a rejected draft. Drop it and explain.
- Do NOT put a number, date, name, or quantity in a draft that the user didn't supply.
- Do NOT impersonate an employee, lawyer, regulator, or another customer.
- Do NOT write a threat other than the real, named complaint route.
- Do NOT write abuse or profanity aimed at a person.
- Do NOT fetch vendor or rights data at runtime.
- Do NOT build a crowdsourced database, contribution endpoint, or shared list.
- Do NOT transmit the local outcome flags.
- Do NOT store conversation text.
- Do NOT build vendor DOM adapters.
- Do NOT dial, navigate a phone tree, or hold a queue position.
- Do NOT present an undated rights entry as current.
- Do NOT use `setTimeout`/`setInterval` in the service worker, or hold state in
  service-worker globals.
- Do NOT make the `onMessage` listener `async`.
- Do NOT add runtime npm dependencies.

## Environment Variables

None. Optional Anthropic key supplied at runtime via `@cbc/core` `keys/vault`.

## Dependencies to Install

```bash
pnpm install
node tools/icons.mjs 23-escape-the-chatbot "#7fb3a3"
```

## Phasing

### Phase 1 — The reference and the ladder, with no model at all
- `data/vendors.json`, `data/rights.json`, `data/ladder.json` for 20 vendors across
  five sectors, each with citation, source, and retrieval date
- `reference/lookup.js`, popup rendering the paths, rights, and ladder
- **Verify**: useful with no model and no key; every entry shows its date; the ladder
  ends at a real regulator URL

### Phase 2 — The guard, before any generation
- `guard.js` and `terms.js`, plus adversarial fixtures: injection requests, fabricated
  numbers, impersonation, threats, abuse
- Guard run over `data/*.json` in CI
- **Verify**: every adversarial fixture is dropped; reason (1) returns the explanation
  and a better lever; nothing is rewritten

### Phase 3 — Drafting
- `read/inject.js`, `local.js`, `prompt.js`, editable draft, clipboard handoff
- **Verify**: no page-write path exists (grep gate); digit runs stripped; drafts trace
  every fact to user input or a reference entry

### Phase 4 — Cloud and polish
- Per-conversation consent with payload preview, ledger, local outcome flags
- **Verify**: cloud consent cannot be made sticky; outcome flags never transmitted;
  the whole product still works with cloud disabled

## Deliverable Checklist

- [ ] Loads unpacked with **no permission dialog**
- [ ] `pnpm verify 23` passes
- [ ] No page-write code path — grep-verified
- [ ] Clipboard is the only handoff, from a gesture
- [ ] No `content_scripts`, host permissions, or dynamic registration
- [ ] Injection fixtures rejected with an explanation and a better lever
- [ ] Every number, date, and name in a draft traces to user input or a reference
- [ ] Impersonation, threat, and abuse checks fire on their fixtures
- [ ] Guard runs over bundled data in CI; no entry instructs a false statement
- [ ] Every rights entry carries citation, source URL, and retrieval date, shown in UI
- [ ] Ladder terminates at a named regulator with a real URL
- [ ] No conversation text written to storage
- [ ] Outcome flags local-only, never transmitted
- [ ] No remote data fetch; no crowd database or contribution endpoint
- [ ] Works with no API key
- [ ] No `setTimeout`/`setInterval` in `src/sw/**`; no service-worker globals
- [ ] Zero runtime dependencies
