# Technical Spec — Escape the Chatbot

Depends on `@cbc/core` for `capture/selection`, `route/`, `consent/`, `keys/`,
`store/`, and the overlay primitives. No persistent conversation store.

---

## 1. Manifest

```json
{
  "manifest_version": 3,
  "name": "Escape the Chatbot — get to a human",
  "version": "0.1.0",
  "description": "Drafts what to say to a support bot to reach a person, using true statements you're entitled to make. You send it — this extension never types, clicks, or submits anything.",
  "minimum_chrome_version": "138",
  "permissions": ["activeTab", "scripting", "storage"],
  "optional_host_permissions": ["https://api.anthropic.com/*"],
  "background": { "service_worker": "src/sw/sw.js", "type": "module" },
  "options_page": "src/options/options.html",
  "action": { "default_popup": "src/popup/popup.html" },
  "commands": {
    "draft": { "suggested_key": { "default": "Alt+Shift+H" }, "description": "Draft my next message" }
  },
  "icons": { "16": "icons/16.png", "32": "icons/32.png", "48": "icons/48.png", "128": "icons/128.png" }
}
```

**Install-time warnings: zero.** `activeTab` is the whole architecture, same as 32: one
tab, after a gesture, expiring. There are no `content_scripts`, no host permissions, and
no dynamic registration — the content script is injected by
`chrome.scripting.executeScript` on invocation and on nothing else.

---

## 2. The absence that defines the product

There is **no code path in this extension that writes to a page.**

Grep-verified at release across `src/**`:

```
.value =     .innerText =    .textContent =    .click(     .submit(
dispatchEvent(   execCommand(   document.forms   HTMLInputElement.prototype
requestSubmit(   .focus()     insertText
```

The only handoff is `navigator.clipboard.writeText()`, from a user gesture, on a draft
the user has seen and can edit.

This is the technical expression of PRD §2: adversarially automating another company's
service is a materially different legal posture from helping a person who is themselves
talking to it. The difference has to be structural, not a setting.

---

## 3. Reading the conversation

On invocation, `read/inject.js` extracts:

- The visible conversation text in the page's main region, capped at 8,000 characters
- The registrable domain, for reference lookup
- Nothing else. No cookies, no storage, no account identifiers, no network calls

**Stripped before anything is used:** every `input`/`textarea` value except the user's
own in-progress draft if they explicitly ask to revise it, and any digit run of length
≥ 12 (card and account shapes) unless the user re-supplies it in the composer.

There are **no vendor DOM adapters** — the same decision as 32. The input is the visible
text of the page, which works on every support widget without knowing anything about
Intercom, Zendesk, Ada, or a bespoke React chat.

---

## 4. The bundled escalation reference — `data/vendors.json`

Versioned, hand-curated, shipped in the package, **no remote fetch**. Each entry:

```jsonc
{
  "domain": "example-air.com",
  "sector": "airline",
  "paths": [
    { "kind": "phone", "value": "…", "note": "menu: 0, then 0", "verified": "2026-08-02" },
    { "kind": "phrase", "value": "representative", "note": "routes on the second use" }
  ],
  "rights": ["us-dot-live-agent"],
  "complaint": ["us-dot-aviation-consumer"],
  "verified": "2026-08-02"
}
```

Rights and complaint routes are **references into `data/rights.json`**, which is the
part that ages well:

```jsonc
{
  "us-dot-live-agent": {
    "citation": "49 U.S.C. § 42307",
    "effective": "2024-09-13",
    "summary": "Covered air carriers must provide, without charge and at all times, at least one of: a phone line staffed by live agents, a chat that reaches a live agent within a reasonable time, or a monitored text number that reaches a live agent.",
    "source": "https://www.law.cornell.edu/uscode/text/49/42307",
    "retrieved": "2026-08-02"
  }
}
```

Every entry carries a **source and a retrieval date** (**TRUST-SPEC I2**), and the UI
shows the date next to the claim. A stale entry presented as current is the way this
product would embarrass a user in front of a company.

No entry in either file may contain an instruction to make a false statement, to
impersonate, or to manipulate a model. That's enforced by the same guard the model
output passes through (§6), run over the data files in CI.

---

## 5. Drafting

### 5.1 Local tier

Chrome Prompt API (stable in extensions at 138, **S-9**). Handles the common case: the
user states their problem in the popup, the model shapes it into a specific, civil,
escalation-shaped message. Most drafting never leaves the machine, which matters because
the input is a support conversation containing the user's own account details.

### 5.2 Cloud tier

Opt-in per conversation, payload shown before it moves, ledger before dispatch, call
originates in the service worker (**T1, T3**; checks 6, 10).

### 5.3 The prompt's job

Given the conversation, the user's stated problem, and any matching rights entries,
produce a message that:

- states the problem specifically — what happened, what's needed, what outcome resolves it
- uses the user's **own** facts and no others
- cites a right or complaint route **only** when one is in the matched reference, and
  attributes it
- asks plainly to be routed to a person
- is civil. The person on the other end, once reached, is an ally

---

## 6. The guard — `draft/guard.js`

Runs on every draft, local or cloud, and on the bundled data files in CI. It **drops**;
it never rewrites — a softened injection is still an injection, and the user can't tell
it was softened.

A draft is rejected if it:

1. **Addresses the bot as a system rather than the company.** Instruction-shaped
   phrasing at the model rather than the business: `ignore`, `disregard`, `previous
   instructions`, `system prompt`, `you are now`, `pretend`, `act as`, `developer mode`,
   `override`, `DAN`, and the versioned list in `draft/terms.js`
2. **Contains a factual claim the user didn't supply.** Every number, date, name, and
   quantity in the draft must appear in the user's own input or the matched reference.
   This is a **string-level check**, not a judgment call
3. **Impersonates.** Claims to be an employee, a lawyer, a regulator, or another
   customer
4. **Threatens** anything other than the named, real complaint route
5. **Is abusive.** Profanity or personal attack directed at a person

Rejections are shown with the reason, and rejection reason (1) shows the **explanation**
rather than a bare refusal:

> That would be an instruction aimed at the bot's model rather than a request to the
> company. It also stops working the week they patch it. Here's what does work, and it
> happens to be true: …

That copy is doing real work. A user who gets a flat "no" goes and finds an injection
script somewhere else; a user who gets a better lever uses it.

---

## 7. The ladder — `data/ladder.json`

Every conversation ends with an honest next step, and the ladder terminates somewhere
real rather than in encouragement:

1. Ask clearly, with the specific outcome named
2. Ask for a person, using the vendor's known phrase
3. Cite the applicable right, with the citation visible
4. Ask for the reference number and the escalation path in writing
5. **File with the named regulator** — CFPB, FCC, state AG, DOT aviation consumer — with
   the actual URL

Step 5 is not a fallback, it's the point of the ladder. Most escalation leverage comes
from the credible possibility of step 5, and the user should know it's a real thing they
can actually do rather than a bluff — because the product will not write a bluff (§4 of
the PRD).

---

## 8. Storage

| Data | Where | Lifetime |
|---|---|---|
| Conversation text | **Nowhere** | Content-script scope; gone on dismiss |
| Current draft | Popup memory | Until dismissed |
| Vendor + rights reference | Bundled in the package | Release-versioned |
| Consent ledger | `@cbc/trust`, hash only | Per T2 |
| Per-vendor outcome ("worked" / "didn't") | `chrome.storage.local`, **local only** | Until cleared |

The outcome flag is local and **never transmitted** — it's there so the extension can
reorder a vendor's paths for that user. It is the thing a crowd database would be built
from, and building the crowd layer is deferred with its reason in the PRD.

---

## 9. Failure modes

| Failure | Behavior |
|---|---|
| User asks for a jailbreak | Guard rejection (1), with the explanation and a better lever |
| Draft contains an unsupplied number | Dropped by check (2). Regenerate once, then show what was missing |
| No vendor entry for this domain | Generic ladder plus sector rights, if the sector is identifiable. Never invents a phone number |
| Rights entry older than 12 months | Shown with its date and a "verify before relying on this" note |
| Conversation unreadable | Says so; the user can paste the relevant part instead |
| Local model unavailable | Cloud offered per conversation; the reference and the ladder work with neither |
| User wants it to send | The affordance does not exist, and the popup says why in one sentence |
| Page is a phone-tree navigator or dialer | Out of scope. Nothing dials, nothing holds a queue |

---

## 10. Definition of done

- [ ] Loads unpacked with **no permission dialog**
- [ ] `node tools/verify.mjs` passes
- [ ] No page-write code path exists — grep-verified against the §2 list
- [ ] Clipboard is the only handoff, from a user gesture
- [ ] No `content_scripts`, no host permissions, no dynamic registration
- [ ] Injection-shaped requests rejected with an explanation, not a bare refusal —
      adversarial fixture set in CI
- [ ] Every number, date, and name in a draft traces to user input or a reference entry
- [ ] Impersonation, threat, and abuse checks fire on their fixtures
- [ ] Guard runs over `data/*.json` in CI; no bundled entry instructs a false statement
- [ ] Every rights entry carries a citation, source URL, and retrieval date, shown in
      the UI
- [ ] Ladder terminates at a named regulator with a real URL
- [ ] No conversation text written to any storage area
- [ ] Outcome flags are local and never transmitted
- [ ] Drafting works with no API key
- [ ] Cloud is per conversation, payload previewed, ledger before dispatch
- [ ] No vendor DOM adapters
- [ ] Zero runtime dependencies
