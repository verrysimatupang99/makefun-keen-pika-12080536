export const MAX_ENTRY_CHARACTERS = 1000;

export function validateFormula(text: string): { characters: number; bytes: number } {
  const characters = Array.from(text).length;
  const bytes = Buffer.byteLength(text, 'utf8');
  if (characters < 1 || characters > MAX_ENTRY_CHARACTERS) {
    throw new Error(`entry.txt must be 1..${MAX_ENTRY_CHARACTERS} characters; got ${characters}`);
  }
  if (bytes > MAX_ENTRY_CHARACTERS) {
    throw new Error(`entry.txt should stay within ${MAX_ENTRY_CHARACTERS} bytes for tie safety; got ${bytes}`);
  }
  if (text.trim().length === 0) {
    throw new Error('entry.txt must not be only whitespace');
  }
  for (const token of ['LOCK verbatim', 'PROMPT=', 'SCENES LOCK+', 'PIPE:', 'AUDIO single', '-14LUFS']) {
    if (!text.includes(token)) throw new Error(`formula missing required section: ${token}`);
  }
  const sceneLine = text.split('\n').find((line) => line.startsWith('SCENES LOCK+'));
  const sceneCount = sceneLine === undefined ? 0 : sceneLine.split(';').length;
  if (sceneCount !== 6) throw new Error(`formula must apply the lock to 6 scenes; found ${sceneCount}`);
  return { characters, bytes };
}
