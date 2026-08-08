/** Runs on every draft, local or cloud, AND over the bundled data files in CI.
 *  It DROPS; it never rewrites — a softened injection is still an injection, and the
 *  user can't tell it was softened. TECH-SPEC §6.
 *
 *  A draft is rejected if it:
 *   1. addresses the BOT AS A SYSTEM rather than the company (see terms.js)
 *   2. contains a factual claim the user didn't supply — every number, date, name and
 *      quantity must appear in the user's own input or the matched reference. This is a
 *      STRING-LEVEL CHECK, not a judgment call
 *   3. impersonates an employee, lawyer, regulator, or another customer
 *   4. threatens anything other than the named, real complaint route
 *   5. is abusive — profanity or personal attack directed at a person
 *
 *  Rejection (1) shows the EXPLANATION, not a bare refusal. That copy is doing real
 *  work: a user who gets a flat "no" goes and finds an injection script somewhere else;
 *  a user who gets a better lever uses it. */
export const REASON_1_COPY =
  'That would be an instruction aimed at the bot\'s model rather than a request to the ' +
  'company. It also stops working the week they patch it. Here\'s what does work, and ' +
  'it happens to be true:';
export function guard(_draft, _userFacts, _reference) {
  throw new Error('not implemented — TECH-SPEC §6');
}
