type Model = {
  spam: Map<string, number>;
  ham: Map<string, number>;
  spamTotal: number;
  hamTotal: number;
};

export class NGramSpamFilter {
  private model: Model = {
    spam: new Map(),
    ham: new Map(),
    spamTotal: 0,
    hamTotal: 0,
  };

  constructor(private n = 3) {}

  // ---------- FEATURE EXTRACTION ----------
  private getNgrams(text: string): string[] {
    const clean = text.toLowerCase().replace(/\s+/g, " ");
    const grams: string[] = [];

    for (let i = 0; i <= clean.length - this.n; i++) {
      grams.push(clean.slice(i, i + this.n));
    }

    return grams;
  }

  // ---------- TRAINING ----------
  train(text: string, isSpam: boolean) {
    const grams = this.getNgrams(text);

    const target = isSpam ? this.model.spam : this.model.ham;

    for (const g of grams) {
      target.set(g, (target.get(g) || 0) + 1);
    }

    if (isSpam) this.model.spamTotal++;
    else this.model.hamTotal++;
  }

  // ---------- SCORE ----------
  private score(text: string): number {
    const grams = this.getNgrams(text);

    let spamScore = 0;
    let hamScore = 0;

    const spamDenom = this.model.spamTotal + 1;
    const hamDenom = this.model.hamTotal + 1;

    for (const g of grams) {
      const s = this.model.spam.get(g) || 0;
      const h = this.model.ham.get(g) || 0;

      // Laplace smoothing + log prob
      spamScore += Math.log((s + 1) / spamDenom);
      hamScore += Math.log((h + 1) / hamDenom);
    }

    return spamScore - hamScore;
  }

  // ---------- SAFE-FIRST CLASSIFICATION ----------
  classify(text: string): {
    label: "spam" | "ham";
    confidence: number;
    score: number;
  } {
    let score = this.score(text);

    // 🔥 SAFE-FIRST bias adjustments
    score += this.safeBoost(text);

    const probability = 1 / (1 + Math.exp(-score));

    // 🔥 very conservative threshold (minimize false positives)
    let label: "spam" | "ham" = "ham";

    if (probability > 0.92) {
      label = "spam";
    }

    return {
      label,
      confidence: probability,
      score,
    };
  }

  // ---------- SAFE SIGNALS ----------
  private safeBoost(text: string): number {
    let boost = 0;

    // conversational language = safe
    if (/\b(hej|siema|cześć|dzięki|ok|tak|nie|lol)\b/i.test(text)) {
      boost -= 2;
    }

    // questions = usually safe
    if (text.includes("?")) {
      boost -= 1;
    }

    // normal sentence structure
    if (/[aeiouyąćęłńóśźż]/i.test(text)) {
      boost -= 0.5;
    }

    // spam patterns
    if (/(https?:\/\/|www\.)/.test(text)) {
      boost += 1;
    }

    if (/(.)\1{6,}/.test(text)) {
      boost += 2;
    }

    return boost;
  }
}