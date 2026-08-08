/** Clipboard is the only handoff, and only from a user gesture. TECH-SPEC §2. */
const $ = (s) => document.querySelector(s);
const send = (kind, payload) =>
  chrome.runtime.sendMessage({ v: 1, kind, reqId: crypto.randomUUID(), payload });

$('#copy').addEventListener('click', () => navigator.clipboard.writeText($('#out').value));
$('#draft').addEventListener('click', () => {
  throw new Error('not implemented — TECH-SPEC §5');
});
