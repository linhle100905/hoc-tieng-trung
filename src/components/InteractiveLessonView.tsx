import React, { useState, useEffect, useRef } from 'react';
import { InteractiveLesson, Exercise } from '../data/lessonExercises';
import {
  Volume2,
  Mic,
  CheckCircle2,
  XCircle,
  Sparkles,
  Trophy,
  BookOpen,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Lightbulb,
  AlertCircle,
  SkipForward,
  Keyboard,
  Eye,
  EyeOff,
  MessageCircle
} from 'lucide-react';
import {
  speakChinese,
  ChineseSpeechRecognizer,
  isSpeechRecognitionSupported,
  evaluateChineseSpeech,
  SpeechSpeed,
  formatSpeedLabel
} from '../utils/speech';
import { SpeedMenuButton } from './SpeedMenuButton';
import { HanziWriterCard } from './HanziWriterCard';
import { LiveMicMeter, PronunciationCoachBox } from './PronunciationCoachBox';
import { TappableHanziText } from './TappableHanziText';
import { translateChineseLocally } from '../utils/chineseTranslate';
import {
  verifyPinyinAnswer,
  applyToneToLastSyllable,
  normalizeHanziForCompare
} from '../utils/pinyinMatch';
import { soundFx } from '../utils/soundFx';
import { useLanguage, translateDifficultyLabel } from '../utils/i18n';
import { getWordPos, getPosLabel, getPosTip } from '../utils/posTagger';
import { HSK1_VOCAB } from '../data/hsk1';
import { HSK2_VOCAB } from '../data/hsk2';
import { HSK3_VOCAB } from '../data/hsk3';
import confetti from 'canvas-confetti';

let hanziPinyinMapCache: Map<string, string> | null = null;
function getTilePinyin(word: string, explicitPinyin?: string): string {
  if (!/[\u4e00-\u9fa5]/.test(word)) return '';
  if (explicitPinyin && explicitPinyin.trim()) return explicitPinyin.trim();
  if (!hanziPinyinMapCache) {
    hanziPinyinMapCache = new Map<string, string>([
      ['的', 'de'], ['吗', 'ma'], ['呢', 'ne'], ['吧', 'ba'], ['了', 'le'], ['呀', 'ya'],
      ['早', 'zǎo'], ['吃', 'chī'], ['喝', 'hē'], ['水', 'shuǐ'], ['茶', 'chá'], ['看', 'kàn'],
      ['去', 'qù'], ['来', 'lái'], ['不', 'bù'], ['没', 'méi'], ['很', 'hěn'], ['个', 'gè'],
      ['一', 'yī'], ['二', 'èr'], ['两', 'liǎng'], ['三', 'sān'], ['四', 'sì'], ['五', 'wǔ'],
      ['六', 'liù'], ['七', 'qī'], ['八', 'bā'], ['九', 'jiǔ'], ['十', 'shí']
    ]);
    for (const v of [...HSK1_VOCAB, ...HSK2_VOCAB, ...HSK3_VOCAB]) {
      if (v.hanzi && v.pinyin && !hanziPinyinMapCache.has(v.hanzi)) {
        hanziPinyinMapCache.set(v.hanzi, v.pinyin);
      }
    }
  }
  const direct = hanziPinyinMapCache.get(word);
  if (direct) return direct;
  const chars = Array.from(word).filter((c) => /[\u4e00-\u9fa5]/.test(c));
  const parts = chars.map((c) => hanziPinyinMapCache!.get(c) || '');
  return parts.every(Boolean) ? parts.join(' ') : '';
}

function splitFillPinyin(
  fullPinyin?: string,
  blankPinyin?: string,
  blankPrefix?: string,
  blankSuffix?: string
): { prefix: string; suffix: string } {
  const norm = (s: string) => s.toLowerCase().replace(/[\s’']/g, '');
  if (fullPinyin && blankPinyin) {
    const cleanBlank = norm(blankPinyin);
    const chars = Array.from(fullPinyin);
    let compact = '';
    const idxMap: number[] = [];
    for (let i = 0; i < chars.length; i++) {
      if (!/[\s’']/.test(chars[i])) {
        compact += chars[i].toLowerCase();
        idxMap.push(i);
      }
    }
    const matchPos = compact.indexOf(cleanBlank);
    if (matchPos !== -1) {
      const startIdx = idxMap[matchPos];
      const endIdx = idxMap[matchPos + cleanBlank.length - 1] + 1;
      return {
        prefix: fullPinyin.slice(0, startIdx).trim(),
        suffix: fullPinyin.slice(endIdx).replace(/^[\s]+/, '')
      };
    }
  }
  return {
    prefix: blankPrefix ? translateChineseLocally(blankPrefix).pinyin : '',
    suffix: blankSuffix ? translateChineseLocally(blankSuffix).pinyin : ''
  };
}

interface InteractiveLessonViewProps {
  lesson: InteractiveLesson;
  onExit: () => void;
  onComplete: (xpEarned: number) => void;
  onNextChapter?: () => void;
  nextChapterNumber?: number;
  nextSubUnitLabel?: string;
  completedChaptersCount?: number;
  totalChaptersCount?: number;
  onStartLevelReview?: () => void;
  isLevelReviewDone?: boolean;
}

export const InteractiveLessonView: React.FC<InteractiveLessonViewProps> = ({
  lesson,
  onExit,
  onComplete,
  onNextChapter,
  nextChapterNumber,
  nextSubUnitLabel,
  completedChaptersCount,
  totalChaptersCount,
  onStartLevelReview,
  isLevelReviewDone
}) => {
  const { lang, t } = useLanguage();
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  
  // For Scramble (Word builder)
  const [selectedWordChips, setSelectedWordChips] = useState<{ chipId: number; text: string; pinyin: string; audioText: string }[]>([]);
  const [availableWordChips, setAvailableWordChips] = useState<{ id: number; text: string; pinyin: string; audioText: string; used: boolean }[]>([]);

  // For Speech
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [spokenResult, setSpokenResult] = useState('');
  const [speakRate, setSpeakRate] = useState<SpeechSpeed>(0.7);
  const [hideSpeakPinyin, setHideSpeakPinyin] = useState(false);
  const [revealSpeakAnswer, setRevealSpeakAnswer] = useState(false);
  const recognizerRef = useRef<ChineseSpeechRecognizer | null>(null);

  // For Pinyin typing exercise & Native Chinese Keyboard Hanzi exercise
  const [pinyinText, setPinyinText] = useState('');
  const [strictToneMode, setStrictToneMode] = useState(false);
  const pinyinInputRef = useRef<HTMLInputElement | null>(null);

  const [hanziInputText, setHanziInputText] = useState('');
  const isComposingRef = useRef(false);
  const hanziInputRef = useRef<HTMLInputElement | null>(null);

  // Status for current question check
  const [checkStatus, setCheckStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isFinished, setIsFinished] = useState(false);

  // Reset entire lesson progression if switching directly to another chapter
  useEffect(() => {
    setStepIndex(0);
    setIsFinished(false);
    setCheckStatus('idle');
    setSelectedChoiceId(null);
    setSpokenResult('');
    setPinyinText('');
    setHanziInputText('');
    setErrorMessage('');
  }, [lesson]);

  const currentExercise: Exercise | undefined = lesson.exercises[stepIndex] || lesson.exercises[0];
  const progressPercent = Math.round(((stepIndex + 1) / lesson.exercises.length) * 100);

  // Initialize or reset state when exercise changes
  useEffect(() => {
    if (!currentExercise) return;
    recognizerRef.current?.stop();
    recognizerRef.current = null;
    setIsListeningMic(false);
    setCheckStatus('idle');
    setSelectedChoiceId(null);
    setSpokenResult('');
    setPinyinText('');
    setHanziInputText('');
    isComposingRef.current = false;
    setErrorMessage('');
    setHideSpeakPinyin(
      currentExercise.speakMode === 'shadow' || currentExercise.speakMode === 'hanziRead'
    );
    setRevealSpeakAnswer(false);

    if (currentExercise.audioText && currentExercise.speakMode !== 'hanziRead') {
      speakChinese(currentExercise.audioText, currentExercise.type === 'speak' ? speakRate : 0.7);
    }

    if (currentExercise.type === 'scramble' && currentExercise.scrambleWords) {
      setSelectedWordChips([]);
      setAvailableWordChips(
        currentExercise.scrambleWords.map((w, index) => ({
          id: index,
          text: w,
          pinyin: getTilePinyin(w, currentExercise.scramblePinyins?.[index]),
          audioText:
            currentExercise.scrambleAudioTexts?.[index] ||
            (/[\u4e00-\u9fa5]/.test(w) ? w : ''),
          used: false
        }))
      );
    }

    return () => {
      recognizerRef.current?.stop();
    };
  }, [stepIndex, currentExercise]);

  const handlePlayAudio = (text?: string) => {
    if (text) speakChinese(text, speakRate);
  };

  // Word chip clicked in Scramble
  const handleChipClick = (chip: { id: number; text: string; pinyin: string; audioText: string; used: boolean }) => {
    if (checkStatus !== 'idle') return;
    if (chip.used) return;

    if (chip.audioText) {
      speakChinese(chip.audioText, speakRate);
    }

    setSelectedWordChips([
      ...selectedWordChips,
      { chipId: chip.id, text: chip.text, pinyin: chip.pinyin, audioText: chip.audioText }
    ]);
    setAvailableWordChips(
      availableWordChips.map((c) => (c.id === chip.id ? { ...c, used: true } : c))
    );
  };

  // Remove word chip from answer zone (or replay audio if already checked)
  const handleRemoveChip = (indexToRemove: number) => {
    const removed = selectedWordChips[indexToRemove];
    if (checkStatus !== 'idle') {
      if (removed?.audioText) speakChinese(removed.audioText, speakRate);
      return;
    }
    const newSelected = selectedWordChips.filter((_, idx) => idx !== indexToRemove);
    setSelectedWordChips(newSelected);

    setAvailableWordChips(
      availableWordChips.map((c) => (c.id === removed.chipId ? { ...c, used: false } : c))
    );
  };

  // Speech Recognition handler
  const handleStartMic = () => {
    if (isListeningMic) {
      // Tap while recording -> stop immediately and evaluate captured transcript
      recognizerRef.current?.stop();
      return;
    }

    if (!isSpeechRecognitionSupported()) {
      setErrorMessage('Trình duyệt này chưa hỗ trợ Micro nhận diện giọng nói (hãy dùng Safari/Chrome hoặc bấm "Bỏ qua câu nói").');
      return;
    }

    setErrorMessage('');
    setCheckStatus('idle');
    setIsListeningMic(true);
    setSpokenResult('');

    const recognizer = new ChineseSpeechRecognizer(
      (text, isFinal) => {
        setSpokenResult(text);
        if (isFinal) {
          setIsListeningMic(false);
          setMicLevel(0);
          verifySpeech(text);
        }
      },
      (err) => {
        setIsListeningMic(false);
        setMicLevel(0);
        setErrorMessage(err);
      },
      () => {
        setIsListeningMic(false);
        setMicLevel(0);
      },
      currentExercise.targetHanzi,
      { onLevelChange: setMicLevel }
    );

    recognizerRef.current = recognizer;
    recognizer.start();
  };

  const verifySpeech = (text: string) => {
    const isMatch = evaluateChineseSpeech(text, currentExercise.targetHanzi || '');

    if (isMatch) {
      setCheckStatus('correct');
      setRevealSpeakAnswer(true);
      soundFx.playSuccess();
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    } else {
      setCheckStatus('wrong');
      soundFx.playWrong();
    }
  };

  // Check Answer Handler
  const handleCheck = () => {
    if (currentExercise.type === 'intro' || currentExercise.type === 'write') {
      goToNextStep();
      return;
    }

    if (currentExercise.type === 'choice' || currentExercise.type === 'listen' || currentExercise.type === 'fill') {
      const selected = currentExercise.options?.find((o) => o.id === selectedChoiceId);
      if (selected?.isCorrect) {
        setCheckStatus('correct');
        soundFx.playSuccess();
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
        if (currentExercise.audioText) speakChinese(currentExercise.audioText);
      } else {
        setCheckStatus('wrong');
        soundFx.playWrong();
      }
    } else if (currentExercise.type === 'scramble') {
      const answer = selectedWordChips.map((c) => c.text).join('');
      const correct = currentExercise.correctOrder?.join('') || '';
      if (answer === correct) {
        setCheckStatus('correct');
        soundFx.playSuccess();
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
        speakChinese(correct);
      } else {
        setCheckStatus('wrong');
        soundFx.playWrong();
      }
    } else if (currentExercise.type === 'pinyinInput') {
      const isCorrect = verifyPinyinAnswer(
        pinyinText,
        currentExercise.targetPinyin || '',
        strictToneMode
      );
      if (isCorrect) {
        setCheckStatus('correct');
        soundFx.playSuccess();
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
        if (currentExercise.audioText) speakChinese(currentExercise.audioText);
      } else {
        setCheckStatus('wrong');
        soundFx.playWrong();
      }
    } else if (currentExercise.type === 'pinyinToHanzi') {
      const userHanzi = normalizeHanziForCompare(hanziInputText);
      const targetHanzi = normalizeHanziForCompare(currentExercise.targetHanzi || '');
      if (userHanzi && userHanzi === targetHanzi) {
        setCheckStatus('correct');
        soundFx.playSuccess();
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
        if (currentExercise.audioText) speakChinese(currentExercise.audioText);
      } else {
        setCheckStatus('wrong');
        soundFx.playWrong();
      }
    }
  };

  const goToNextStep = () => {
    if (stepIndex < lesson.exercises.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setIsFinished(true);
      soundFx.playLevelUp();
      confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 } });
      onComplete(lesson.xpReward || 25);
    }
  };

  if (!currentExercise) return null;

  const exercisePos = getWordPos(currentExercise.targetHanzi);

  const canCheck =
    currentExercise.type === 'intro' ||
    currentExercise.type === 'write' ||
    (currentExercise.type === 'choice' && selectedChoiceId !== null) ||
    (currentExercise.type === 'listen' && selectedChoiceId !== null) ||
    (currentExercise.type === 'fill' && selectedChoiceId !== null) ||
    (currentExercise.type === 'scramble' && selectedWordChips.length > 0) ||
    (currentExercise.type === 'pinyinInput' && pinyinText.trim().length > 0) ||
    (currentExercise.type === 'pinyinToHanzi' && hanziInputText.trim().length > 0) ||
    (currentExercise.type === 'speak' && checkStatus !== 'idle');

  const totalChCount = totalChaptersCount ?? (lesson.levelNumber === 0 ? 5 : 6);

  if (isFinished) {
    const rewardXp = lesson.xpReward || 25;
    const isLevelReview = lesson.lessonKind === 'levelReview';
    const isAllDone = (completedChaptersCount ?? totalChCount) >= totalChCount;
    return (
      <div className="flex flex-col items-center justify-center p-6 bg-white/82 rounded-3xl border border-pink-200/80 text-center shadow-2xl my-auto animate-fade-in pt-[max(48px,env(safe-area-inset-top,48px))] pb-[max(36px,env(safe-area-inset-bottom,36px))]">
        <div className="w-20 h-20 bg-emerald-500/20 border-2 border-emerald-500/40 rounded-full flex items-center justify-center mb-4">
          <Trophy className="w-10 h-10 text-amber-600 animate-bounce" />
        </div>
        <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
          {isLevelReview
            ? t(
                `Hoàn Thành Ôn Tập Tổng Hợp • Ải ${lesson.levelNumber}`,
                `完成第 ${lesson.levelNumber} 关综合总复习`
              )
            : lesson.chapterNumber
            ? t(
                `Hoàn Thành Chương ${lesson.chapterNumber}/${totalChCount}${lesson.subUnitId ? ` • Phần ${lesson.subUnitId}` : ''} • Ải ${lesson.levelNumber}`,
                `完成第 ${lesson.chapterNumber}/${totalChCount} 章 • 第 ${lesson.levelNumber} 关`
              )
            : t('Hoàn Thành Bài Học!', '完成本节课程！')}
        </span>
        <h2 className="text-xl font-bold text-rose-950 mt-1">
          {lesson.chapterTitle ? `${lesson.levelTitle}: ${lesson.chapterTitle}` : lesson.levelTitle}
        </h2>
        {lesson.difficultyLabel && (
          <span className="mt-1.5 text-xs font-bold px-3 py-0.5 rounded-full bg-amber-500/15 text-amber-700 border border-amber-500/30">
            {translateDifficultyLabel(lesson.difficultyLabel, lang)}
          </span>
        )}
        <p className="text-xs text-rose-800 mt-2">
          {isLevelReview
            ? t(
                `Xuất sắc! Bạn đã vượt qua trọn bộ ${lesson.exercises.length} câu tổng hợp của Ải này!`,
                `太棒了！你已完成本关全部 ${lesson.exercises.length} 道综合复习题！`
              )
            : t(
                'Bạn vừa tự tay vượt qua toàn bộ các thử thách trong bài học này!',
                '你已经顺利完成了本节的全部挑战！'
              )}
        </p>

        <div className="my-5 p-4 bg-white/85 rounded-2xl border border-pink-200/90 w-full max-w-xs">
          <span className="text-xs text-rose-600">{t('Phần thưởng đạt được:', '获得奖励：')}</span>
          <p className="text-3xl font-extrabold text-amber-600 mt-1">+{rewardXp} XP</p>
          <p className="text-xs text-emerald-600 font-semibold mt-1">
            {isLevelReview
              ? t(
                  `🔓 Đã hoàn tất Ải ${lesson.levelNumber} & mở khóa Ải tiếp theo!`,
                  `🔓 已通关第 ${lesson.levelNumber} 关并解锁下一关！`
                )
              : isAllDone
              ? isLevelReviewDone
                ? t(
                    `🎉 Đã xong ${totalChCount}/${totalChCount} chương & Ôn tổng hợp Ải ${lesson.levelNumber}!`,
                    `🎉 已完成第 ${lesson.levelNumber} 关 ${totalChCount}/${totalChCount} 章及总复习！`
                  )
                : t(
                    `🎯 Đã xong ${totalChCount}/${totalChCount} chương! Mở khóa Ải Ôn tập Tổng hợp Ải ${lesson.levelNumber}!`,
                    `🎯 已完成 ${totalChCount}/${totalChCount} 章！已解锁第 ${lesson.levelNumber} 关综合总复习！`
                  )
              : t(
                  `📌 Tiến độ Ải ${lesson.levelNumber}: ${completedChaptersCount}/${totalChCount} chương hoàn thành`,
                  `📌 第 ${lesson.levelNumber} 关进度：已完成 ${completedChaptersCount}/${totalChCount} 章`
                )}
          </p>
        </div>

        <div className="w-full max-w-xs space-y-2.5">
          {!isLevelReview && isAllDone && onStartLevelReview && (
            <button
              onClick={onStartLevelReview}
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-400 hover:to-rose-400 text-white font-bold rounded-2xl text-sm shadow-xl shadow-rose-400/30 transition active:scale-95 flex items-center justify-center gap-1.5"
            >
              {t(`🎯 Ôn tập Tổng hợp Ải ${lesson.levelNumber}`, `🎯 第 ${lesson.levelNumber} 关总复习`)}{' '}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {onNextChapter && (nextSubUnitLabel || nextChapterNumber) && (
            <button
              onClick={onNextChapter}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold rounded-2xl text-sm shadow-xl shadow-green-600/30 transition active:scale-95 flex items-center justify-center gap-1.5"
            >
              {nextSubUnitLabel || t(`Học tiếp Chương ${nextChapterNumber}`, `继续学习第 ${nextChapterNumber} 章`)}{' '}
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={onExit}
            className={`w-full py-3 font-bold rounded-2xl text-sm transition active:scale-95 ${
              (onNextChapter && (nextSubUnitLabel || nextChapterNumber)) || (!isLevelReview && isAllDone && onStartLevelReview)
                ? 'bg-white/85 hover:bg-pink-100/90 text-rose-900 border border-pink-200/90'
                : 'bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white shadow-xl shadow-green-600/30'
            }`}
          >
            {t('Quay lại sơ đồ Ải', '返回关卡地图')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full justify-between pt-1 pb-2 px-0.5">
      {/* TOP PROGRESS BAR: BỌC TRONG KHUNG TRẮNG TRONG HỒNG PHẤN */}
      <div className="shrink-0 bg-white/88 backdrop-blur-md border border-pink-200/90 rounded-2xl px-3 py-2.5 shadow-sm shadow-pink-200/40 space-y-1.5">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onExit}
            className="p-1.5 rounded-xl bg-pink-50 border border-pink-200 text-rose-600 hover:bg-pink-100 transition active:scale-95"
            title={t('Quay lại sơ đồ Ải', '返回关卡地图')}
            aria-label={t('Quay lại sơ đồ Ải', '返回关卡地图')}
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 bg-pink-100/90 h-3 rounded-full overflow-hidden p-0.5 border border-pink-200">
            <div
              className="bg-gradient-to-r from-pink-400 via-rose-400 to-rose-500 h-full rounded-full transition-all duration-300 shadow-sm"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <span className="text-xs font-mono font-extrabold text-rose-600 shrink-0">
            {stepIndex + 1}/{lesson.exercises.length}
          </span>
        </div>

        {lesson.lessonKind === 'levelReview' ? (
          <div className="flex items-center justify-between text-[11px] px-0.5 gap-2">
            <span className="font-bold text-rose-900 truncate">
              {t(
                `Ải ${lesson.levelNumber} • 🎯 Ôn tập Tổng hợp`,
                `第${lesson.levelNumber}关 • 🎯 综合总复习`
              )}: {lesson.levelTitle}
            </span>
            <span className="text-amber-600 font-bold whitespace-nowrap shrink-0">
              {translateDifficultyLabel(lesson.difficultyLabel, lang)}
            </span>
          </div>
        ) : lesson.chapterNumber ? (
          <div className="flex items-center justify-between text-[11px] px-0.5 gap-2">
            <span className="font-bold text-rose-900 truncate">
              {t(
                `Ải ${lesson.levelNumber} • Chương ${lesson.chapterNumber}/${totalChCount}`,
                `第${lesson.levelNumber}关 • 第${lesson.chapterNumber}/${totalChCount}章`
              )}
            </span>
            <span className="text-rose-600 font-semibold whitespace-nowrap shrink-0">
              {lesson.subUnitId
                ? t(`Phần ${lesson.subUnitId} • ${lesson.exercises.length} câu`, `第${lesson.subUnitId}节 • ${lesson.exercises.length}题`)
                : translateDifficultyLabel(lesson.difficultyLabel, lang)}
            </span>
          </div>
        ) : null}
      </div>

      {/* EXERCISE CONTENT AREA: CĂN GIỮA THOÁNG ĐÃNG */}
      <div className="flex-1 min-h-0 overflow-y-auto py-3.5 flex flex-col justify-center">
        {/* Prompt title inside Frosted White Glass Pill (ẩn ở bài intro & bài nói để gọn) */}
        {currentExercise.type !== 'speak' && currentExercise.type !== 'intro' && (
          <div className="w-full max-w-sm mx-auto mb-3 bg-white/88 backdrop-blur-md border border-pink-200/90 rounded-2xl px-4 py-2.5 shadow-sm shadow-pink-200/35">
            <h3 className="text-sm font-bold text-rose-950 text-center leading-snug">
              {currentExercise.prompt}
            </h3>
          </div>
        )}

        {/* 1. INTRO TYPE (Học từ mới) */}
        {currentExercise.type === 'intro' && (
          <div className="bg-white/82 border border-pink-200/90 rounded-3xl p-6 text-center shadow-2xl animate-fade-in w-full max-w-sm mx-auto">
            <h1
              className={`font-chinese font-bold text-rose-950 mb-2 tracking-wider ${
                (currentExercise.targetHanzi?.length || 0) > 5 ? 'text-4xl leading-snug' : 'text-7xl'
              }`}
            >
              <TappableHanziText text={currentExercise.targetHanzi} speed={speakRate} />
            </h1>
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-2xl font-bold text-rose-600 font-mono">
                {currentExercise.targetPinyin}
              </span>
              <button
                onClick={() => handlePlayAudio(currentExercise.audioText)}
                className="p-2 rounded-full bg-red-500/20 text-rose-600 hover:text-rose-950 transition active:scale-95"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5 flex-wrap mb-3">
              {exercisePos && (
                <span
                  className={`inline-block border px-3 py-1 rounded-full text-xs font-extrabold whitespace-nowrap ${exercisePos.badgeClass}`}
                >
                  {getPosLabel(exercisePos, lang)}
                </span>
              )}
              {currentExercise.hanViet && (
                <span className="inline-block bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full text-xs text-amber-700 font-semibold">
                  {t('Hán Việt:', '汉越音：')} {currentExercise.hanViet}
                </span>
              )}
            </div>

            <p className="text-base font-semibold text-emerald-600 mb-3">
              {t('Nghĩa:', '释义：')} {currentExercise.targetVietnamese}
            </p>

            {exercisePos && (
              <div className="bg-pink-50/90 p-2.5 rounded-2xl border border-pink-200/90 text-left text-xs text-rose-800 mb-2.5 leading-snug">
                <span className="font-bold text-rose-700">
                  📌 {getPosLabel(exercisePos, lang)}:
                </span>{' '}
                {getPosTip(exercisePos, lang)}
              </div>
            )}

            {currentExercise.tips && (
              <div className="bg-white/85 p-3 rounded-2xl border border-pink-200/90 text-left text-xs text-rose-800 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{currentExercise.tips}</span>
              </div>
            )}
          </div>
        )}

        {/* 2. CHOICE & LISTEN TYPE (Trắc nghiệm & Nghe chọn) */}
        {(currentExercise.type === 'choice' || currentExercise.type === 'listen') && (
          <div className="space-y-3 w-full max-w-sm mx-auto">
            {currentExercise.type === 'listen' && (
              <div className="flex justify-center mb-4">
                <button
                  onClick={() => handlePlayAudio(currentExercise.audioText)}
                  className="w-20 h-20 rounded-full bg-rose-400/30 border-2 border-red-500 flex items-center justify-center text-rose-600 hover:text-rose-950 transition active:scale-95 shadow-xl shadow-red-600/20 animate-pulse"
                >
                  <Volume2 className="w-10 h-10" />
                </button>
              </div>
            )}

            {currentExercise.type === 'choice' && currentExercise.audioText && (
              <div className="flex items-center justify-center gap-2 mb-2">
                <button
                  onClick={() => handlePlayAudio(currentExercise.audioText)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold shadow-md shadow-rose-300/40 transition active:scale-95"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>{t('Nghe phát âm', '听发音')}</span>
                </button>
                <SpeedMenuButton speed={speakRate} onChange={setSpeakRate} size="xs" />
              </div>
            )}

            {currentExercise.targetHanzi && (
              <div className="text-center mb-3">
                <div className="inline-flex flex-col items-center bg-white/88 backdrop-blur-md border border-pink-200 rounded-2xl px-6 py-3 shadow-md shadow-pink-200/40">
                  <span
                    className={`font-chinese font-bold text-rose-950 ${
                      currentExercise.targetHanzi.length > 6
                        ? 'text-2xl leading-snug'
                        : currentExercise.targetHanzi.length > 3
                        ? 'text-4xl'
                        : 'text-5xl'
                    }`}
                  >
                    <TappableHanziText text={currentExercise.targetHanzi} speed={speakRate} />
                  </span>
                  {currentExercise.type === 'choice' && currentExercise.targetPinyin && (
                    <span className="mt-1 text-xs font-mono font-semibold text-rose-500">
                      {currentExercise.targetPinyin}
                    </span>
                  )}
                    {exercisePos && (
                      <span
                        className={`mt-1.5 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${exercisePos.badgeClass}`}
                      >
                        {getPosLabel(exercisePos, lang)}
                      </span>
                    )}
                    {checkStatus !== 'idle' && currentExercise.tips && (
                      <p className="mt-1.5 text-[11px] text-rose-700 bg-pink-50 border border-pink-200 rounded-xl px-2.5 py-1 leading-snug">
                        💡 {currentExercise.tips}
                      </p>
                    )}
                  </div>
                </div>
              )}

            <div className="grid grid-cols-1 gap-2.5">
              {currentExercise.options?.map((opt) => {
                const isSelected = selectedChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => {
                      if (currentExercise.type === 'choice' && /[\u4e00-\u9fa5]/.test(opt.text)) {
                        speakChinese(opt.text, speakRate);
                      }
                      if (checkStatus === 'idle') setSelectedChoiceId(opt.id);
                    }}
                    className={`p-4 rounded-2xl border text-left transition-all duration-200 flex items-center justify-between active:scale-[0.98] ${
                      isSelected
                        ? 'bg-white/85 border-amber-400 ring-2 ring-amber-400/30 shadow-lg'
                        : 'bg-white/82 border-pink-200/90 hover:bg-white/85'
                    }`}
                  >
                    <div>
                      <span className="font-bold text-sm text-rose-950 block">
                        {opt.text}
                      </span>
                      {opt.subText && (
                        <span className="text-xs text-rose-600">{opt.subText}</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. SCRAMBLE TYPE (Ghép câu thẻ từ Duolingo) */}
        {currentExercise.type === 'scramble' && (
          <div className="space-y-5 w-full max-w-sm mx-auto">
            {/* Vietnamese Target sentence */}
            <div className="bg-white/82 p-4 rounded-2xl border border-pink-200/90 flex items-center justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-rose-600">{t('Câu cần ghép:', '要拼的句子：')}</p>
                <p className="text-base font-bold text-rose-950 mt-0.5 leading-snug">
                  "{currentExercise.targetVietnamese}"
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <SpeedMenuButton speed={speakRate} onChange={setSpeakRate} size="xs" />
                <button
                  onClick={() => handlePlayAudio(currentExercise.audioText)}
                  className="p-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-md shadow-rose-300/40 hover:opacity-95 transition active:scale-95"
                  title={t('Nghe lại câu', '重听句子')}
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Answer Assembly Drop Zone */}
            <div className="min-h-[64px] p-3 rounded-2xl border-2 border-dashed border-pink-200/90 bg-pink-50/85 flex flex-wrap gap-2 items-center">
              {selectedWordChips.length === 0 ? (
                <span className="text-xs text-rose-400 italic pl-1">
                  Chạm vào các thẻ từ bên dưới để ghép vào đây...
                </span>
              ) : (
                selectedWordChips.map((chip, idx) => (
                  <button
                    key={`${chip.chipId}-${idx}`}
                    onClick={() => handleRemoveChip(idx)}
                    className="px-3.5 py-1.5 bg-gradient-to-r from-pink-400 to-rose-400 border border-pink-300 text-white rounded-xl shadow-md active:scale-95 transition text-center"
                  >
                    <span className="block font-chinese font-bold text-lg leading-tight">{chip.text}</span>
                    {chip.pinyin && (
                      <span className="block font-sans text-[11px] font-medium text-pink-50/95 mt-0.5 leading-none">
                        {chip.pinyin}
                      </span>
                    )}
                  </button>
                ))
              )}
            </div>

            {/* Available Word Bank */}
            <div className="pt-1 bg-white/82 backdrop-blur-md border border-pink-200/90 rounded-2xl p-3 shadow-sm">
              <p className="text-xs font-bold text-rose-600 mb-2 text-center">Ngân hàng thẻ từ:</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {availableWordChips.map((chip) => (
                  <button
                    key={chip.id}
                    onClick={() => handleChipClick(chip)}
                    disabled={chip.used || checkStatus !== 'idle'}
                    className={`px-3.5 py-1.5 rounded-2xl border transition-all active:scale-95 shadow-md text-center ${
                      chip.used
                        ? 'bg-white/82 border-pink-200/80 text-slate-700 opacity-40 cursor-not-allowed'
                        : 'bg-white/85 hover:bg-pink-100/90 border-pink-300/80 text-rose-950 hover:border-amber-400'
                    }`}
                  >
                    <span className="block font-chinese font-bold text-lg leading-tight">{chip.text}</span>
                    {chip.pinyin && (
                      <span className="block font-sans text-[11px] font-medium text-rose-700/90 mt-0.5 leading-none">
                        {chip.pinyin}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. FILL IN THE BLANK (Điền từ hội thoại) */}
        {currentExercise.type === 'fill' && (() => {
          const pickedOption = selectedChoiceId
            ? currentExercise.options?.find((o) => o.id === selectedChoiceId)
            : undefined;
          const fillPinyinParts = splitFillPinyin(
            currentExercise.targetPinyin,
            currentExercise.blankPinyin,
            currentExercise.blankPrefix,
            currentExercise.blankSuffix
          );
          const hasFillPinyin = Boolean(fillPinyinParts.prefix || fillPinyinParts.suffix);

          return (
          <div className="space-y-4 w-full max-w-sm mx-auto">
            <div className="bg-white/92 p-4 rounded-2xl border border-pink-200/90 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs text-rose-600 truncate">{currentExercise.dialogueContext}</span>
                {currentExercise.audioText && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <SpeedMenuButton speed={speakRate} onChange={setSpeakRate} size="xs" />
                    <button
                      onClick={() => handlePlayAudio(currentExercise.audioText)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-[11px] font-bold shadow-sm active:scale-95 transition"
                      title={t('Nghe câu điền từ', '听句子')}
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{t('Nghe', '听')}</span>
                    </button>
                  </div>
                )}
              </div>
              <div className="mt-2 text-lg font-chinese font-bold text-rose-950 flex flex-wrap items-center gap-1 leading-relaxed">
                {currentExercise.dialogueSpeaker && (
                  <span className="text-xs font-sans text-amber-700 mr-1">
                    {currentExercise.dialogueSpeaker}
                  </span>
                )}
                {currentExercise.blankPrefix && (
                  <TappableHanziText text={currentExercise.blankPrefix} speed={speakRate} />
                )}
                <span className="px-3 py-1 border-b-2 border-amber-400 text-amber-800 font-bold bg-amber-50 rounded">
                  {pickedOption ? pickedOption.text : '____'}
                </span>
                {currentExercise.blankSuffix && (
                  <TappableHanziText text={currentExercise.blankSuffix} speed={speakRate} />
                )}
              </div>
              {hasFillPinyin && (
                <p className="mt-2 text-xs font-mono font-semibold text-rose-500 leading-relaxed flex flex-wrap items-center gap-1">
                  {fillPinyinParts.prefix && <span>{fillPinyinParts.prefix}</span>}
                  <span className="px-1.5 py-0.5 rounded bg-amber-50 border border-amber-300/80 text-amber-700 font-bold">
                    {pickedOption?.subText || '____'}
                  </span>
                  {fillPinyinParts.suffix && <span>{fillPinyinParts.suffix}</span>}
                </p>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2.5 pt-2">
              {currentExercise.options?.map((opt) => {
                const isSelected = selectedChoiceId === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => {
                      if (/[\u4e00-\u9fa5]/.test(opt.text)) {
                        speakChinese(opt.text, speakRate);
                      }
                      if (checkStatus === 'idle') setSelectedChoiceId(opt.id);
                    }}
                    className={`p-3.5 rounded-2xl border text-center transition-all shadow-sm ${
                      isSelected
                        ? 'bg-amber-50/95 border-amber-400 text-amber-900 font-bold ring-2 ring-amber-400/50 shadow-md'
                        : 'bg-white/95 border-pink-200/90 text-rose-950 hover:bg-pink-50/95'
                    }`}
                  >
                    <span className="text-2xl font-chinese block">{opt.text}</span>
                    <span className="text-[11.5px] text-rose-600 block mt-0.5">{opt.subText}</span>
                  </button>
                );
              })}
            </div>
          </div>
          );
        })()}

        {/* 4B. WRITE TYPE (Tập viết chữ Hán trực tiếp trong bài học) */}
        {currentExercise.type === 'write' && (
          <div className="w-full max-w-sm mx-auto flex flex-col items-center gap-2">
            {currentExercise.audioText && (
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => handlePlayAudio(currentExercise.audioText)}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold shadow-sm transition active:scale-95"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>{t('Nghe phát âm', '听发音')}</span>
                </button>
                <SpeedMenuButton speed={speakRate} onChange={setSpeakRate} size="xs" />
              </div>
            )}
            <HanziWriterCard
              character={currentExercise.targetHanzi || '你'}
              pinyin={currentExercise.targetPinyin || ''}
              hanViet={currentExercise.hanViet || ''}
              meaning={currentExercise.targetVietnamese || ''}
              onQuizPass={() => setCheckStatus('correct')}
            />
          </div>
        )}

        {/* 5. SPEAK TYPE (Luyện nói Micro — 4 cấp độ từ từ đơn đến phản xạ đối đáp) */}
        {currentExercise.type === 'speak' && (
          <div className="flex flex-col items-center text-center space-y-3 w-full max-w-sm mx-auto">
            {/* Q&A Reflex Mode (Chương 4): Hiện lời đối phương hỏi & che đáp án */}
            {currentExercise.speakMode === 'qaReflex' && currentExercise.questionHanzi ? (
              <div className="w-full space-y-2.5">
                {/* Opponent Question Card */}
                <div className="w-full p-3.5 rounded-2xl bg-white/82 border border-sky-500/40 text-left space-y-1 shadow-lg">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-normal text-sky-700 whitespace-nowrap shrink-0">
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" /> {t('Đối phương hỏi bạn:', '对方问你：')}
                    </span>
                    <button
                      type="button"
                      onClick={() => speakChinese(currentExercise.questionHanzi || '', speakRate)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-700 text-[11px] font-bold whitespace-nowrap shrink-0 active:scale-95"
                    >
                      <Volume2 className="w-3.5 h-3.5 shrink-0" /> {t('Nghe câu hỏi', '听问题')}
                    </button>
                  </div>
                  <p className="text-lg font-bold font-chinese text-rose-950 leading-snug">
                    <TappableHanziText text={currentExercise.questionHanzi} speed={speakRate} />
                  </p>
                  <p className="text-xs text-sky-700 font-mono">{currentExercise.questionPinyin}</p>
                  <p className="text-xs text-rose-600">“{currentExercise.questionMeaning}”</p>
                </div>

                {/* User Target Reply (Masked by default for real reflex!) */}
                <div className="w-full p-3.5 rounded-2xl bg-pink-50/85 border border-amber-500/40 space-y-2">
                  <p className="text-base font-extrabold text-rose-950">
                    “{currentExercise.targetVietnamese}”
                  </p>

                  {revealSpeakAnswer || checkStatus === 'correct' ? (
                    <div className="pt-2 border-t border-pink-200/80 space-y-1 animate-fade-in">
                      <p className="text-2xl font-bold font-chinese text-emerald-700">
                        <TappableHanziText text={currentExercise.targetHanzi} speed={speakRate} />
                      </p>
                      <p className="text-sm font-mono font-bold text-amber-700">
                        {currentExercise.targetPinyin}
                      </p>
                      <button
                        type="button"
                        onClick={() => speakChinese(currentExercise.targetHanzi || '', speakRate)}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 text-xs font-bold mt-1"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Nghe câu trả lời mẫu ({speakRate}x)
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealSpeakAnswer(true)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 pt-1"
                    >
                      <Eye className="w-3.5 h-3.5" /> Bí quá? Hé xem chữ Hán & Pinyin gợi ý
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Standard Word / Sentence / Shadowing Speaking Card (Glass White Card) */
              <div className="w-full bg-white/86 backdrop-blur-md border border-pink-200/90 rounded-3xl p-5 shadow-xl shadow-pink-200/40 space-y-2.5">
                {exercisePos && (
                  <div>
                    <span
                      className={`inline-block text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${exercisePos.badgeClass}`}
                    >
                      {getPosLabel(exercisePos, lang)}
                    </span>
                  </div>
                )}
                <h1
                  className={`font-chinese font-bold text-rose-950 px-2 ${
                    (currentExercise.targetHanzi?.length || 0) > 8
                      ? 'text-2xl leading-snug'
                      : (currentExercise.targetHanzi?.length || 0) > 5
                      ? 'text-3xl leading-snug'
                      : 'text-5xl'
                  }`}
                >
                  <TappableHanziText text={currentExercise.targetHanzi} speed={speakRate} />
                </h1>

                {currentExercise.speakMode === 'hanziRead' ? (
                  <>
                    {!revealSpeakAnswer && checkStatus !== 'correct' ? (
                      <div className="space-y-1.5">
                        <p className="text-xs italic text-rose-600 bg-pink-50 border border-pink-200 rounded-full px-3 py-1 inline-block">
                          👁️ {t('Nhìn mặt Chữ Hán & tự đọc to (đang ẩn Pinyin)', '只看汉字大声朗读（已隐藏拼音）')}
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-1 animate-fade-in">
                        <p className="text-xl font-mono font-bold text-rose-500">
                          {currentExercise.targetPinyin}
                        </p>
                        <p className="text-base font-semibold text-rose-800">
                          “{currentExercise.targetVietnamese}”
                        </p>
                      </div>
                    )}

                    {currentExercise.tips && (
                      <div className="bg-pink-50/90 border border-pink-200/80 rounded-2xl px-3 py-2 text-left text-xs text-rose-800 flex items-start gap-1.5">
                        <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{currentExercise.tips}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-center gap-2 flex-wrap pt-1">
                      <button
                        type="button"
                        onClick={() => setRevealSpeakAnswer((v) => !v)}
                        className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200 text-xs font-bold text-rose-700 active:scale-95"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {revealSpeakAnswer
                          ? t('Ẩn gợi ý Pinyin', '隐藏拼音提示')
                          : t('Hé Pinyin & Nghĩa', '偷看拼音与释义')}
                      </button>

                      {(revealSpeakAnswer || checkStatus !== 'idle') && (
                        <div className="w-full flex items-center justify-center gap-2 flex-wrap pt-1">
                          <button
                            type="button"
                            onClick={() => speakChinese(currentExercise.targetHanzi || '', speakRate)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-50 hover:bg-pink-100 text-rose-900 text-xs font-bold border border-pink-200 active:scale-95"
                          >
                            <Volume2 className="w-4 h-4 text-rose-500" /> {t(`Nghe (${formatSpeedLabel(speakRate)})`, `听音 (${formatSpeedLabel(speakRate)})`)}
                          </button>
                          <SpeedMenuButton speed={speakRate} onChange={setSpeakRate} size="xs" />
                        </div>
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    {!hideSpeakPinyin ? (
                      <p className="text-xl font-mono font-bold text-rose-500">
                        {currentExercise.targetPinyin}
                      </p>
                    ) : (
                      <p className="text-xs italic text-rose-600 bg-pink-50 border border-pink-200 rounded-full px-3 py-1 inline-block">
                        🔒 {t('Đang ẩn Pinyin để luyện đọc thẳng mặt chữ Hán', '已隐藏拼音，练习直读汉字')}
                      </p>
                    )}

                    <p className="text-base font-semibold text-rose-800">“{currentExercise.targetVietnamese}”</p>

                    {/* Controls: Audio + Speed Menu + Toggle Pinyin */}
                    <div className="flex items-center justify-center gap-2 flex-wrap pt-1.5">
                      <button
                        type="button"
                        onClick={() => speakChinese(currentExercise.targetHanzi || '', speakRate)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-50 hover:bg-pink-100 text-rose-900 text-xs font-bold border border-pink-200 active:scale-95"
                      >
                        <Volume2 className="w-4 h-4 text-rose-500" /> {t(`Nghe (${formatSpeedLabel(speakRate)})`, `听范读 (${formatSpeedLabel(speakRate)})`)}
                      </button>

                      <SpeedMenuButton speed={speakRate} onChange={setSpeakRate} size="xs" />

                      {currentExercise.speakMode === 'shadow' && (
                        <button
                          type="button"
                          onClick={() => setHideSpeakPinyin((v) => !v)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-pink-50 hover:bg-pink-100 border border-pink-200 text-xs font-bold text-rose-700 active:scale-95"
                        >
                          {hideSpeakPinyin ? (
                            <>
                              <Eye className="w-3.5 h-3.5" /> {t('Hiện Pinyin', '显示拼音')}
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3.5 h-3.5" /> {t('Ẩn Pinyin', '隐藏拼音')}
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Speed Menu for QA Reflex mode */}
            {currentExercise.speakMode === 'qaReflex' && (
              <div className="flex justify-center">
                <SpeedMenuButton speed={speakRate} onChange={setSpeakRate} size="sm" />
              </div>
            )}

            <div className="pt-2 flex flex-col items-center gap-2">
              <button
                onClick={handleStartMic}
                aria-label={t('Micro thu âm', '麦克风录音')}
                title={isListeningMic ? t('Đang nghe... Bấm để dừng', '正在聆听...点击停止') : t('Bấm Micro để nói', '按麦克风说话')}
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl shadow-pink-400/40 border-4 border-white/90 active:scale-95 ${
                  isListeningMic
                    ? 'bg-rose-500 text-white animate-pulse ring-4 ring-rose-400/50'
                    : 'bg-gradient-to-tr from-pink-400 to-rose-400 text-white hover:scale-105'
                }`}
              >
                <Mic className="w-8 h-8" />
              </button>
              {isListeningMic && <LiveMicMeter level={micLevel} />}
            </div>

            {spokenResult && (
              <div className="p-2.5 rounded-xl bg-white/82 border border-pink-200/80 text-xs w-full">
                {t('Máy nghe:', '识别结果：')}{' '}
                <strong className="text-rose-950 font-chinese font-bold">"{spokenResult}"</strong>
              </div>
            )}

            <PronunciationCoachBox
              targetHanzi={currentExercise.targetHanzi || ''}
              targetPinyin={currentExercise.targetPinyin}
              spokenText={spokenResult}
              hasFailed={checkStatus === 'wrong'}
              canRevealTarget={
                revealSpeakAnswer ||
                checkStatus === 'wrong' ||
                checkStatus === 'correct' ||
                currentExercise.speakMode !== 'qaReflex'
              }
              speed={speakRate}
            />

            {errorMessage && (
              <div className="p-3 rounded-2xl bg-amber-50/90 border border-amber-500/50 text-amber-800 text-xs flex items-start gap-2 text-left w-full animate-fade-in">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            {checkStatus === 'idle' && (
              <button
                onClick={() => {
                  recognizerRef.current?.stop();
                  goToNextStep();
                }}
                className="inline-flex items-center justify-center px-5 py-2 rounded-xl bg-white/88 hover:bg-pink-50 text-rose-800 text-xs font-bold border border-pink-200/90 transition active:scale-95"
              >
                {t('Tiếp theo', '下一题')}
              </button>
            )}
          </div>
        )}

        {/* 6. PINYIN INPUT TYPE (Nhìn chữ Hán, tự viết Pinyin) */}
        {currentExercise.type === 'pinyinInput' && (
          <div className="flex flex-col items-center text-center space-y-3.5 w-full max-w-sm mx-auto">
            {/* Hanzi Display Card on Top */}
            <div className="w-full bg-white/82 border border-pink-200/90 rounded-3xl p-5 shadow-xl">
              {exercisePos && (
                <div className="mb-1.5">
                  <span
                    className={`inline-block text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${exercisePos.badgeClass}`}
                  >
                    {getPosLabel(exercisePos, lang)}
                  </span>
                </div>
              )}
              <h1
                className={`font-chinese font-bold text-rose-950 tracking-wider mb-2 ${
                  (currentExercise.targetHanzi?.length || 0) > 8
                    ? 'text-2xl leading-snug'
                    : (currentExercise.targetHanzi?.length || 0) > 4
                    ? 'text-4xl leading-snug'
                    : 'text-6xl'
                }`}
              >
                <TappableHanziText text={currentExercise.targetHanzi} speed={speakRate} />
              </h1>

              {currentExercise.targetVietnamese && (
                <p className="text-xs font-semibold text-emerald-600 mb-2.5">
                  Nghĩa: {currentExercise.targetVietnamese}
                </p>
              )}

              <button
                onClick={() => handlePlayAudio(currentExercise.audioText || currentExercise.targetHanzi)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-red-500/15 border border-red-500/30 text-rose-700 hover:text-rose-950 text-xs transition active:scale-95"
              >
                <Volume2 className="w-3.5 h-3.5" /> Nghe phát âm
              </button>
            </div>

            {/* Pinyin Input Box */}
            <div className="w-full space-y-2">
              <div className="relative">
                <Keyboard className="w-4 h-4 text-rose-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  ref={pinyinInputRef}
                  type="text"
                  value={pinyinText}
                  disabled={checkStatus === 'correct'}
                  onChange={(e) => {
                    if (checkStatus === 'wrong') setCheckStatus('idle');
                    setPinyinText(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      if (checkStatus === 'idle' && pinyinText.trim()) handleCheck();
                      else if (checkStatus === 'correct') goToNextStep();
                    }
                  }}
                  placeholder="Gõ Pinyin vào đây (vd: ni hao)..."
                  autoComplete="off"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  className="w-full bg-white/82 border-2 border-pink-200/90 focus:border-amber-400 rounded-2xl pl-10 pr-9 py-3.5 text-base font-mono font-bold text-rose-950 placeholder-rose-400 focus:outline-none transition"
                />
                {pinyinText && checkStatus !== 'correct' && (
                  <button
                    type="button"
                    onClick={() => {
                      setPinyinText('');
                      setCheckStatus('idle');
                      pinyinInputRef.current?.focus();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-600 hover:text-rose-950 text-xs p-1"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* 1-Tap Quick Tone Bar + Mode Switch */}
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  {([1, 2, 3, 4] as const).map((tone) => {
                    const marks = ['ˉ', 'ˊ', 'ˇ', 'ˋ'];
                    return (
                      <button
                        key={tone}
                        type="button"
                        onClick={() => {
                          setPinyinText((prev) => applyToneToLastSyllable(prev, tone));
                          pinyinInputRef.current?.focus();
                        }}
                        className="px-2 py-1.5 rounded-xl bg-white/88 hover:bg-pink-100/90 border border-pink-200/90 text-amber-700 font-mono text-[11px] font-bold whitespace-nowrap active:scale-95 transition"
                        title={`Gắn thanh ${tone} vào âm vừa gõ`}
                      >
                        {tone} {marks[tone - 1]}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => {
                      setPinyinText((prev) => prev + 'ü');
                      pinyinInputRef.current?.focus();
                    }}
                    className="px-2 py-1.5 rounded-xl bg-white/88 hover:bg-pink-100/90 border border-pink-200/90 text-emerald-700 font-mono text-[11px] font-bold whitespace-nowrap active:scale-95 transition"
                    title="Chèn chữ ü"
                  >
                    ü
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setStrictToneMode((v) => !v)}
                  className={`px-2 py-1.5 rounded-xl border text-[10.5px] font-bold whitespace-nowrap shrink-0 transition ${
                    strictToneMode
                      ? 'bg-amber-500/20 border-amber-500/50 text-amber-700'
                      : 'bg-white/88 border-pink-200/80 text-rose-600'
                  }`}
                >
                  {strictToneMode ? 'Đúng dấu' : 'Bỏ dấu'}
                </button>
              </div>
            </div>
          </div>
        )}
        {/* 7. PINYIN TO HANZI (Dùng bàn phím tiếng Trung của máy gõ Pinyin ra chữ Hán) */}
        {currentExercise.type === 'pinyinToHanzi' && (
          <div className="flex flex-col items-center text-center space-y-4 w-full max-w-sm mx-auto">
            {/* Vietnamese Meaning Prompt Card (Hides Hanzi until checked) */}
            <div className="w-full bg-white/82 border border-pink-200/90 rounded-3xl p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-500/10 border border-amber-500/20 px-3 py-0.5 rounded-full">
                  {t('Nghĩa tiếng Việt', '越南语释义')}
                </span>
                {exercisePos && (
                  <span
                    className={`inline-block text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border whitespace-nowrap ${exercisePos.badgeClass}`}
                  >
                    {getPosLabel(exercisePos, lang)}
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-rose-950 leading-snug px-1">
                "{currentExercise.targetVietnamese}"
              </h2>

              <button
                onClick={() => handlePlayAudio(currentExercise.audioText || currentExercise.targetHanzi)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-red-500/15 border border-red-500/30 text-rose-700 hover:text-rose-950 text-xs transition active:scale-95"
              >
                <Volume2 className="w-4 h-4" /> Nghe phát âm gợi ý
              </button>
            </div>

            {/* Native Chinese Keyboard Input Box */}
            <div className="w-full space-y-2">
              <div className="relative">
                <Keyboard className="w-4 h-4 text-rose-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  ref={hanziInputRef}
                  type="text"
                  lang="zh-Hans"
                  enterKeyHint="done"
                  value={hanziInputText}
                  disabled={checkStatus === 'correct'}
                  onCompositionStart={() => {
                    isComposingRef.current = true;
                  }}
                  onCompositionEnd={(e) => {
                    isComposingRef.current = false;
                    setHanziInputText(e.currentTarget.value);
                  }}
                  onChange={(e) => {
                    if (checkStatus === 'wrong') setCheckStatus('idle');
                    setHanziInputText(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !isComposingRef.current) {
                      if (checkStatus === 'idle' && hanziInputText.trim()) handleCheck();
                      else if (checkStatus === 'correct') goToNextStep();
                    }
                  }}
                  placeholder="Chuyển bàn phím tiếng Trung & gõ Pinyin..."
                  className="w-full bg-white/82 border-2 border-pink-200/90 focus:border-amber-400 rounded-2xl pl-10 pr-9 py-3.5 text-xl font-chinese font-bold text-rose-950 placeholder:font-sans placeholder:text-xs placeholder:font-normal placeholder-rose-400 focus:outline-none transition text-center"
                />
                {hanziInputText && checkStatus !== 'correct' && (
                  <button
                    type="button"
                    onClick={() => {
                      setHanziInputText('');
                      setCheckStatus('idle');
                      hanziInputRef.current?.focus();
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-600 hover:text-rose-950 text-xs p-1"
                  >
                    ✕
                  </button>
                )}
              </div>

              <p className="text-xs text-rose-700 leading-relaxed px-3 py-2 bg-white/85 backdrop-blur-md border border-pink-200 rounded-xl shadow-sm">
                💡 Bật <strong className="text-rose-950">bàn phím tiếng Trung (Pinyin)</strong> trên điện thoại và gõ Pinyin để chọn ra chữ Hán như bình thường.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* BOTTOM ACTION DRAWER: NẰM CAO HẲN LÊN TRÊN THANH HOME IPHONE */}
      <div className="shrink-0 pt-2 pb-1">
        {/* Correct Result Banner */}
        {checkStatus === 'correct' && (
          <div className="p-3.5 mb-2 rounded-2xl bg-emerald-50/90 border border-emerald-500/60 flex items-center justify-between gap-2 text-emerald-700 animate-fade-in shadow-xl">
            <div className="flex items-center gap-2 min-w-0">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-rose-950">{t('Chính xác! Xuất sắc!', '回答正确！太棒了！')}</p>
                <p className="text-xs text-emerald-600 truncate">
                  {currentExercise.type === 'pinyinInput'
                    ? `${t('Pinyin chuẩn:', '标准拼音：')} ${currentExercise.targetPinyin}`
                    : currentExercise.type === 'pinyinToHanzi'
                    ? `${currentExercise.targetHanzi} (${currentExercise.targetPinyin})`
                    : '+10 XP'}
                </p>
              </div>
            </div>
            <button
              onClick={goToNextStep}
              className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white font-extrabold rounded-xl text-xs shadow-lg shadow-emerald-500/30 transition active:scale-95 shrink-0"
            >
              {t('Tiếp theo', '下一题')}
            </button>
          </div>
        )}

        {/* Wrong Result Banner */}
        {checkStatus === 'wrong' && (
          <div className="p-3.5 mb-2 rounded-2xl bg-rose-50/90 border border-rose-500/60 flex items-center justify-between gap-2 text-rose-700 animate-fade-in shadow-xl">
            <div className="flex items-center gap-2 min-w-0">
              <XCircle className="w-6 h-6 text-rose-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-rose-950">{t('Chưa chính xác!', '还不太准确！')}</p>
                <p className="text-xs text-rose-700">
                  {currentExercise.type === 'scramble'
                    ? `${t('Đáp án:', '答案：')} ${currentExercise.correctOrder?.join(' ')}`
                    : currentExercise.type === 'pinyinInput'
                    ? `${t('Pinyin chuẩn:', '标准拼音：')} ${currentExercise.targetPinyin}`
                    : currentExercise.type === 'pinyinToHanzi'
                    ? `${t('Đáp án:', '答案：')} ${currentExercise.targetHanzi} (${currentExercise.targetPinyin})`
                    : currentExercise.type === 'speak'
                    ? t('Máy nghe chưa khớp câu mẫu. Bạn có thể đọc lại hoặc bỏ qua.', '语音不太匹配，请重读或跳过。')
                    : t('Hãy thử lại nhé!', '请再试一次！')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => setCheckStatus('idle')}
                className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl text-xs transition active:scale-95"
              >
                {t('Thử lại', '重试')}
              </button>
              {currentExercise.type === 'speak' && (
                <button
                  onClick={goToNextStep}
                  className="px-3 py-2 bg-white/85 hover:bg-pink-100/90 text-rose-900 font-bold rounded-xl text-xs transition active:scale-95"
                >
                  {t('Bỏ qua →', '跳过 →')}
                </button>
              )}
            </div>
          </div>
        )}

        {/* Main Check Button (Ẩn nút thừa khi đang chờ bấm Micro ở bài tập nói) */}
        {checkStatus === 'idle' && currentExercise.type !== 'speak' && (
          <button
            onClick={handleCheck}
            disabled={!canCheck}
            className={`w-full py-3.5 rounded-2xl font-bold text-sm uppercase tracking-wider transition-all duration-200 active:scale-[0.98] ${
              canCheck
                ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-lg shadow-pink-300/50'
                : 'bg-white/88 text-rose-400 cursor-not-allowed border border-pink-200/90'
            }`}
          >
            {currentExercise.type === 'intro' || currentExercise.type === 'write'
              ? t('Tiếp tục', '继续')
              : t('Kiểm tra', '检查')}
          </button>
        )}
      </div>
    </div>
  );
};
