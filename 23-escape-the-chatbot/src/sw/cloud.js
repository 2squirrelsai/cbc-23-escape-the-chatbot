/** The ONLY network calls. Opt-in per conversation, payload shown before it moves,
 *  ledger before dispatch, originates here in the service worker (TRUST-SPEC T1, T3;
 *  checks 6, 10). TECH-SPEC §5.2. */
export async function draftWithCloud(_conversation, _problem, _rights) {
  throw new Error('not implemented — TECH-SPEC §5.2');
}
