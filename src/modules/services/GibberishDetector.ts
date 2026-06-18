function wordShapeScore(text: string): number {
  const words = text.split(/\s+/);

  let badWords = 0;

  for (const w of words) {
    // bardzo długie "pseudo-słowa"
    if (w.length > 12) badWords++;

    // brak samogłosek
    if (!/[aeiouyąćęłńóśźż]/i.test(w)) badWords++;

    // losowe mixy liter+cyfr
    if (/[0-9]/.test(w) && /[a-z]/i.test(w)) badWords++;
  }

  return badWords / words.length;
}

function wordRealism(text: string): number {
  const words = text.toLowerCase().split(/\s+/);

  let realistic = 0;

  for (const w of words) {
    // małe słowa (2–10 znaków) + samogłoski = bardziej "ludzkie"
    const hasVowels = /[aeiouyąćęłńóśźż]/.test(w);
    const reasonableLen = w.length >= 2 && w.length <= 10;

    if (hasVowels && reasonableLen) realistic++;
  }

  return realistic / words.length;
}

type GibberishResult = {
  gibberish: boolean;
  score: number;
  confidence: number;
};

export function isGibberish(text: string): GibberishResult {
  const clean = text.trim();

  if (clean.length < 4) {
    return {
      gibberish: false,
      score: 0,
      confidence: 0,
    };
  }

  let score = 0;

  // ---------- 1. word structure (kluczowe) ----------
  const shape = wordShapeScore(clean);   // 0 = OK, 1 = bardzo źle
  const realism = wordRealism(clean);    // 1 = OK, 0 = gibberish

  score += shape * 4;                    // silny sygnał
  score += (1 - realism) * 4;            // równie silny sygnał

  // ---------- 2. keyboard smash patterns ----------
  if (/(.)\1{5,}/.test(clean)) {
    score += 2;
  }

  // bardzo długie "słowa"
  const words = clean.split(/\s+/);
  if (words.some(w => w.length > 15)) {
    score += 1.5;
  }

  // brak samogłosek globalnie
  if (!/[aeiouyąćęłńóśźż]/i.test(clean)) {
    score += 2;
  }

  // zbyt duży chaos znaków (entropy proxy)
  const uniqueRatio = new Set(clean.toLowerCase()).size / clean.length;
  if (uniqueRatio > 0.85) {
    score += 1;
  }

  // ---------- 3. normalization ----------
  const confidence = 1 / (1 + Math.exp(-score)); // sigmoid

  // ---------- 4. DECISION (SAFE-FIRST) ----------
  // ważne: wysoki próg = mniej false positives
  const gibberish = confidence > 0.88;

  return {
    gibberish,
    score,
    confidence,
  };
}