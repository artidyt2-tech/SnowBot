const ROSALINA_REFERENCE = /\brosalina\b|\bwaifu\b|\bnovia\b|\besposa\b|\btu vieja\b/i;
const QUESTION_CUE = /[¿?]|\b(qu[eé]|qui[eé]n|cu[aá]l|c[oó]mo|por qu[eé]|opinas|piensas|te gusta|te encanta|hablame|háblame|dime|es tu|tu waifu|tu novia|tu esposa)\b/i;

/**
 * Snow's very specific response when someone asks about Rosalina.
 * The slash command is already a question; free-text replies require a question cue.
 */
export function getSnowSpecialReply(text, { assumeQuestion = false } = {}) {
  if (typeof text !== 'string' || !ROSALINA_REFERENCE.test(text)) {
    return null;
  }

  if (!assumeQuestion && !QUESTION_CUE.test(text)) {
    return null;
  }

  return 'Simon w, es mi vieja, no la veas';
}
