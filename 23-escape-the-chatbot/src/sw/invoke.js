/** The ONLY injection path. activeTab: one tab, after a gesture, expiring.
 *  No content_scripts, no host permissions, no dynamic registration. TECH-SPEC §1. */
export function onCommand(_command, tab) {
  // chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['src/read/inject.js'] })
  throw new Error('not implemented — TECH-SPEC §1');
}
export const handlers = (msg, sender, sendResponse) => {
  if (msg?.v !== 1) return;
  const run = async () => {
    switch (msg.kind) {
      case 'etc.read':   throw new Error('not implemented — TECH-SPEC §3');
      case 'etc.draft':  throw new Error('not implemented — TECH-SPEC §5');
      case 'etc.cloud':  throw new Error('not implemented — TECH-SPEC §5.2');
      case 'etc.outcome':throw new Error('not implemented — TECH-SPEC §8');
      default: return null;
    }
  };
  run().then((r) => sendResponse({ ok: true, result: r }),
             (e) => sendResponse({ ok: false, error: String(e?.message ?? e) }));
  return true;
};
