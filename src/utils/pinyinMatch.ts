// Helpers for Mandarin Pinyin normalization, mobile tone insertion, and grading

const TONE_MAP: Record<string, [string, string, string, string, string]> = {
  a: ['ā', 'á', 'ǎ', 'à', 'a'],
  e: ['ē', 'é', 'ě', 'è', 'e'],
  i: ['ī', 'í', 'ǐ', 'ì', 'i'],
  o: ['ō', 'ó', 'ǒ', 'ò', 'o'],
  u: ['ū', 'ú', 'ǔ', 'ù', 'u'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü']
};

const CHAR_TO_BASE: Record<string, string> = {};
Object.entries(TONE_MAP).forEach(([base, variants]) => {
  variants.forEach((v) => {
    CHAR_TO_BASE[v] = base;
  });
});

// Strip tones and punctuation for lenient mobile comparison (e.g. "Nǐ hǎo!" -> "nihao")
export function normalizePinyinLenient(input: string): string {
  return input
    .toLowerCase()
    .replace(/[’'`.,\/#!$%\^&\*;:{}=\-_~()?!，。！？、；：“”‘（）\s]/g, '')
    .split('')
    .map((ch) => {
      if (CHAR_TO_BASE[ch]) {
        const b = CHAR_TO_BASE[ch];
        return b === 'ü' ? 'u' : b;
      }
      if (ch === 'v') return 'u'; // Accept "nv" / "lv" / "nu" / "lu" cleanly
      if (/[1-5]/.test(ch)) return ''; // Ignore numeric tones like ni3 hao3
      return ch;
    })
    .join('');
}

// Normalize for strict tone mode (keeps diacritics & ü, removes spacing/punctuation/case)
export function normalizePinyinStrict(input: string): string {
  return input
    .toLowerCase()
    .replace(/v/g, 'ü')
    .replace(/[’'`.,\/#!$%\^&\*;:{}=\-_~()?!，。！？、；：“”‘（）\s]/g, '');
}

export function verifyPinyinAnswer(
  userInput: string,
  targetPinyin: string,
  strictTone: boolean = false
): boolean {
  if (!userInput.trim() || !targetPinyin.trim()) return false;

  if (strictTone) {
    return normalizePinyinStrict(userInput) === normalizePinyinStrict(targetPinyin);
  }

  return normalizePinyinLenient(userInput) === normalizePinyinLenient(targetPinyin);
}

// Apply Mandarin tone mark (1..4) to the last syllable in the input string
// Follows official Pinyin tone placement rules: a > o > e > iu/ui (2nd vowel) > single vowel
export function applyToneToLastSyllable(text: string, tone: 1 | 2 | 3 | 4): string {
  if (!text) return text;

  const lastSpaceIdx = Math.max(text.lastIndexOf(' '), text.lastIndexOf('’'), text.lastIndexOf("'"));
  const prefix = text.slice(0, lastSpaceIdx + 1);
  const syllable = text.slice(lastSpaceIdx + 1);

  if (!syllable) return text;

  const chars = syllable.split('');
  const bases = chars.map((c) => {
    const lower = c.toLowerCase();
    return CHAR_TO_BASE[lower] || lower;
  });

  // Determine target vowel index inside the last syllable
  let targetIdx = -1;
  const aIdx = bases.lastIndexOf('a');
  const oIdx = bases.lastIndexOf('o');
  const eIdx = bases.lastIndexOf('e');

  if (aIdx !== -1) {
    targetIdx = aIdx;
  } else if (oIdx !== -1) {
    targetIdx = oIdx;
  } else if (eIdx !== -1) {
    targetIdx = eIdx;
  } else {
    // Check iu / ui (tone goes on the second vowel)
    for (let i = bases.length - 1; i >= 1; i--) {
      if ((bases[i - 1] === 'i' && bases[i] === 'u') || (bases[i - 1] === 'u' && bases[i] === 'i')) {
        targetIdx = i;
        break;
      }
    }
    if (targetIdx === -1) {
      for (let i = bases.length - 1; i >= 0; i--) {
        if (bases[i] === 'i' || bases[i] === 'u' || bases[i] === 'ü') {
          targetIdx = i;
          break;
        }
      }
    }
  }

  if (targetIdx === -1) return text;

  const baseVowel = bases[targetIdx] as keyof typeof TONE_MAP;
  const toned = TONE_MAP[baseVowel]?.[tone - 1];
  if (!toned) return text;

  // Preserve capitalization if original character was uppercase
  const orig = chars[targetIdx];
  chars[targetIdx] = orig === orig.toUpperCase() && orig !== orig.toLowerCase() ? toned.toUpperCase() : toned;

  return prefix + chars.join('');
}

// Normalize Chinese Hanzi input/target (ignore punctuation, spaces, and case for tokens like WiFi/PDF)
export function normalizeHanziForCompare(text: string): string {
  return text
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`'’"“”‘’~()?!，。！？、；：（）\s]/g, '')
    .toLowerCase()
    .trim();
}
