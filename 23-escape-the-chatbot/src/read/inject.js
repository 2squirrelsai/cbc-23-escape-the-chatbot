/** Visible conversation text, capped at 8,000 chars, plus the registrable domain.
 *  Nothing else — no cookies, no storage, no account identifiers, no network calls.
 *
 *  Stripped before use: every input/textarea value except the user's own in-progress
 *  draft when they ask to revise it, and any digit run of length >= 12 (card and
 *  account shapes) unless the user re-supplies it in the composer.
 *
 *  NO VENDOR DOM ADAPTERS — same decision as 32. Visible page text works on every
 *  support widget without knowing anything about Intercom, Zendesk, Ada, or a bespoke
 *  React chat. TECH-SPEC §3.
 *
 *  THIS FILE, AND EVERY FILE IN THIS EXTENSION, CONTAINS NO PAGE-WRITE PATH. No
 *  `.value =`, no `.click()`, no dispatchEvent, no requestSubmit. Grep-verified at
 *  release (TECH-SPEC §2). */
export const MAX_CHARS = 8000;
export function readConversation() {
  throw new Error('not implemented — TECH-SPEC §3');
}
