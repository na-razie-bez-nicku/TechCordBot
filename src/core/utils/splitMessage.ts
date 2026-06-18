export function splitIntoChunks(text: string, maxLen: number = 2000): string[] {
  // dzielimy po kropkach, ale zachowujemy sens zdań
  const sentences = text
    .split(".")
    .map(s => s.trim())
    .filter(Boolean)
    .map(s => s + ".");

  const result: string[] = [];
  let current = "";

  for (const sentence of sentences) {
    // jeśli pojedyncze zdanie jest ekstremalnie długie
    if (sentence.length > maxLen) {
      // wypchnij aktualny chunk
      if (current) {
        result.push(current);
        current = "";
      }

      // brutalny fallback: dzielenie na kawałki
      for (let i = 0; i < sentence.length; i += maxLen) {
        result.push(sentence.slice(i, i + maxLen));
      }
      continue;
    }

    // sprawdź czy zmieści się do aktualnego chunku
    if ((current + sentence).length > maxLen) {
      if (current) result.push(current);
      current = sentence;
    } else {
      current += (current ? " " : "") + sentence;
    }
  }

  if (current) result.push(current);

  return result;
}