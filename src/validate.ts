export const MAX_ENTRY_CHARACTERS = 1000;

export function validateFormula(text: string): { characters: number; bytes: number } {
  const characters = Array.from(text).length;
  const bytes = Buffer.byteLength(text, 'utf8');
  if (characters < 1 || characters > MAX_ENTRY_CHARACTERS) {
    throw new Error(`entry.txt must be 1..${MAX_ENTRY_CHARACTERS} characters; got ${characters}`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry.txt must not be only whitespace');
  }
  return { characters, bytes };
}
