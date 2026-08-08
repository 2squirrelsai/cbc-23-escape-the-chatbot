/** Chrome Prompt API (stable in extensions at 138, S-9). Most drafting never leaves the
 *  machine, which matters because the input is a support conversation containing the
 *  user's own account details. TECH-SPEC §5.1. */
export async function draftLocally(_conversation, _problem, _rights) {
  throw new Error('not implemented — TECH-SPEC §5.1');
}
