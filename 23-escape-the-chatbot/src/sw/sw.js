/**
 * Escape the Chatbot — service worker entry.
 * Static top-level listeners only. No globals. No timers.
 *
 * TWO LINES DEFINE THIS PRODUCT.
 *
 * IT NEVER JAILBREAKS. The target is ESCALATION, not guardrail circumvention.
 * Anthropic's usage policy bars circumventing another system's guardrails, and a
 * product shipping prompt-injection scripts gets pulled and deserves to be.
 *
 * IT NEVER ACTS. It drafts; the user sends. Adversarially automating another company's
 * service is a materially different legal posture from helping a person who is
 * themselves talking to it — and that difference is STRUCTURAL here, not a setting.
 *
 * The honest levers are the durable ones: statutory rights, regulatory complaint
 * routes, the magic words that are just words, and a specific resolvable ask. All true,
 * all citable, none patched out next Tuesday.
 */
import { onCommand, handlers } from './invoke.js';

chrome.commands.onCommand.addListener(onCommand);
chrome.runtime.onMessage.addListener(handlers);
