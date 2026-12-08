import type { VocabWord } from './hsk1';

export type CompactVocabTuple = [
  hanzi: string,
  pinyin: string,
  hanViet: string,
  meaning: string,
  category: string,
  exampleHanzi: string,
  examplePinyin: string,
  exampleMeaning: string
];

export function buildHskVocab(
  level: 'HSK 1' | 'HSK 2' | 'HSK 3',
  startId: number,
  rows: CompactVocabTuple[]
): VocabWord[] {
  return rows.map((r, idx) => ({
    id: startId + idx,
    hanzi: r[0],
    pinyin: r[1],
    hanViet: r[2],
    meaning: r[3],
    category: r[4],
    level,
    exampleHanzi: r[5],
    examplePinyin: r[6],
    exampleMeaning: r[7],
    tips: `Âm Hán Việt: "${r[2]}" (${r[4]}). Luyện gõ Pinyin "${r[1]}" để nhớ nhanh mặt chữ.`
  }));
}
