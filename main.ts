// The Internet in One Word — entry builder (program/v1)
// Judge brief: a single word, funny by itself, true about the WHOLE
// internet (not one app/site/mood), surprising (not the first obvious
// reach), and landing in one beat — short, correctly spelled, instant.
//
// Candidate draft pool (~10), first pass:
//   1. Doomscrolling — funny and true, but the most obvious reach of
//      2024-26; fails the surprise test and skews to one phone habit.
//   2. Brainrot      — trendy and funny, but also an obvious reach now,
//      and it names one content mood rather than the whole medium.
//   3. Oversharing   — everyone publishing too much about themselves,
//      everywhere, all the time: posts, reviews, diaries, hot takes.
//   4. Receipts      — slang-funny (the internet keeps receipts), but
//      the fit needs slang knowledge; a literal reading loses it.
//   5. Forever       — true (nothing online ever dies) and dry, but
//      the laugh is faint; more nod than laugh.
//   6. Opinions      — dry and true, but flat as a joke; low surprise.
//   7. Strangers     — true (we live among strangers online), mild laugh.
//   8. Yelling       — vivid image of everyone shouting at once, but
//      it is one mood of the internet, not the whole of it.
//   9. Slop          — short and current, but it is one content slice
//      (AI filler), not the whole internet.
//  10. Lurking       — funny to insiders, too quiet to describe the
//      loud whole; also a single behaviour, not the medium.
//  11. Clickbait     — instantly funny, but it is one tactic, one slice.
//
// Revision pass — head-to-head against the judge's ordered criteria:
//   * Single word: Oversharing, Doomscrolling, Brainrot, Forever,
//     Opinions, Strangers, Yelling, Lurking and Clickbait all pass;
//     none of the pool needs a phrase, so criterion 1 ties.
//   * Laugh by itself: Oversharing earns an instant recognition laugh —
//     every reader has done it and watched everyone else do it.
//     Forever and Opinions only nod; Strangers and Lurking are quiet.
//   * True of the WHOLE internet: Oversharing spans social posts,
//     forums, reviews, livestreams, comment sections and group chats —
//     the medium's core act is publishing yourself to strangers.
//     Yelling, Slop and Clickbait each name only one slice or mood.
//   * Surprise: Doomscrolling and Brainrot are the words everyone
//     reaches for first this year; Oversharing is a half-step sideways
//     — familiar the instant it lands, not guessed in advance.
//   * One beat: 11 plain letters, correctly spelled, no slang key
//     needed (unlike Receipts), readable before the reader thinks.
// Final pick after revision: Oversharing — laugh first, then the nod:
// the whole internet really is humanity oversharing, forever, at once.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Oversharing";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
