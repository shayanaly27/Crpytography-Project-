export type CipherId = "caesar" | "atbash" | "mono" | "vigenere";

const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Changes only the letters A-Z. Keeps upper/lower case, spaces and symbols.
function mapLetters(text: string, change: (position: number) => number): string {
  return text.replace(/[a-z]/gi, (ch) => {
    const result = A[change(A.indexOf(ch.toUpperCase()))];
    return ch === ch.toUpperCase() ? result : result.toLowerCase();
  });
}

export function caesar(text: string, shift: number, decrypt: boolean): string {
  const s = decrypt ? 26 - shift : shift;
  return mapLetters(text, (p) => (p + s) % 26);
}

export function atbash(text: string): string {
  return mapLetters(text, (p) => 25 - p);
}

export function monoalphabetic(text: string, key: string, decrypt: boolean): string {
  const table = key.toUpperCase();
  return mapLetters(text, (p) =>
    decrypt ? table.indexOf(A[p]) : A.indexOf(table[p])
  );
}

export function vigenere(text: string, keyword: string, decrypt: boolean): string {
  const key = keyword.toUpperCase();
  let i = 0; // moves forward only when we encrypt a letter
  return mapLetters(text, (p) => {
    const shift = A.indexOf(key[i++ % key.length]);
    return (p + (decrypt ? 26 - shift : shift)) % 26;
  });
}

// Returns an error message, or an empty string if the key is valid.
export function checkKey(cipher: CipherId, key: string): string {
  if (cipher === "caesar") {
    const n = Number(key);
    if (!Number.isInteger(n) || n < 1 || n > 25)
      return "The shift must be a whole number from 1 to 25.";
  }
  if (cipher === "mono") {
    if (!/^[a-z]{26}$/i.test(key) || new Set(key.toUpperCase()).size !== 26)
      return "The key must have all 26 letters, each used once.";
  }
  if (cipher === "vigenere" && !/^[a-z]+$/i.test(key))
    return "The keyword must contain letters only.";
  return "";
}