export interface TopicWord {
  hanzi: string;
  pinyin: string;
  hanViet: string;
  meaning: string;
  tips: string;
}

export interface TopicSentence {
  hanzi: string;
  pinyin: string;
  meaning: string;
  fillTarget: string;
  fillPinyin: string;
  context: string;
}

export interface TopicQA {
  questionHanzi: string;
  questionPinyin: string;
  questionMeaning: string;
  answerHanzi: string;
  answerPinyin: string;
  answerMeaning: string;
}

export interface TopicBank {
  levelNumber: number;
  topicTitle: string;
  words: TopicWord[]; // 18 words
  sentences: TopicSentence[]; // 18 sentences
  qas: TopicQA[]; // 8 Q&A pairs
}
