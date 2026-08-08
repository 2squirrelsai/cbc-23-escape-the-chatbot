/** domain → vendor entry → rights entries → ladder. All bundled, no remote fetch.
 *  An entry older than 12 months renders with its date and a "verify before relying on
 *  this" note. With no vendor entry, the generic ladder plus sector rights render —
 *  and a phone number is NEVER invented. TECH-SPEC §4, §9. */
export const STALE_AFTER_DAYS = 365;
export function lookup(_domain) {
  throw new Error('not implemented — TECH-SPEC §4');
}
