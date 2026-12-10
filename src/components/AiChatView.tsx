import React, { useState, useRef, useEffect } from 'react';
import {
  CHAT_SCENARIOS,
  ChatScenario,
  GEMINI_KEY_STORAGE,
  generateAiChatReply
} from '../utils/aiChatEngine';
import {
  speakChinese,
  ChineseSpeechRecognizer,
  isSpeechRecognitionSupported,
  SpeechSpeed
} from '../utils/speech';
import { SpeedMenuButton } from './SpeedMenuButton';
import { LiveMicMeter } from './PronunciationCoachBox';
import { TappableHanziText } from './TappableHanziText';
import { translateChineseLocally } from '../utils/chineseTranslate';
import { soundFx } from '../utils/soundFx';
import { useLanguage, translateScenarioLabel, translatePartnerName } from '../utils/i18n';
import {
  Mic,
  Send,
  Volume2,
  Eye,
  EyeOff,
  RotateCcw,
  Settings,
  X,
  CheckCircle2,
  Lightbulb,
  AlertCircle,
  Menu,
  ChevronDown,
  Check
} from 'lucide-react';

interface AiChatViewProps {
  onXpEarned: (xp: number) => void;
}

interface ChatMessage {
  id: number;
  role: 'ai' | 'user';
  hanzi: string;
  pinyin?: string;
  vietnamese?: string;
  feedback?: string;
  isUnclear?: boolean;
  isVerified?: boolean;
  source?: 'gemini' | 'builtin';
}

export const AiChatView: React.FC<AiChatViewProps> = ({ onXpEarned }) => {
  const { lang, t } = useLanguage();
  const [activeScenario, setActiveScenario] = useState<ChatScenario>(CHAT_SCENARIOS[0]);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 1,
      role: 'ai',
      hanzi: CHAT_SCENARIOS[0].opening.hanzi,
      pinyin: CHAT_SCENARIOS[0].opening.pinyin,
      vietnamese: CHAT_SCENARIOS[0].opening.vietnamese
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [hideHints, setHideHints] = useState(false);
  const [speed, setSpeed] = useState<SpeechSpeed>(0.7);
  const [showScenarioMenu, setShowScenarioMenu] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [micError, setMicError] = useState('');

  // Optional Gemini API Key settings drawer
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [geminiKey, setGeminiKey] = useState<string>(
    () => localStorage.getItem(GEMINI_KEY_STORAGE) || ''
  );
  const [keySavedToast, setKeySavedToast] = useState(false);

  const endRef = useRef<HTMLDivElement | null>(null);
  const recognizerRef = useRef<ChineseSpeechRecognizer | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isSending]);

  useEffect(() => {
    return () => {
      recognizerRef.current?.stop();
    };
  }, []);

  const switchScenario = (sc: ChatScenario) => {
    recognizerRef.current?.stop();
    setIsListening(false);
    setActiveScenario(sc);
    setMessages([
      {
        id: Date.now(),
        role: 'ai',
        hanzi: sc.opening.hanzi,
        pinyin: sc.opening.pinyin,
        vietnamese: sc.opening.vietnamese
      }
    ]);
    setInputText('');
    setMicError('');
    setShowScenarioMenu(false);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const handleSend = async (overrideText?: string) => {
    const textToSend = (overrideText ?? inputText).trim();
    if (!textToSend || isSending) return;

    setInputText('');
    setMicError('');

    const userMsgId = Date.now();
    const localTrans = translateChineseLocally(textToSend);

    const userMsg: ChatMessage = {
      id: userMsgId,
      role: 'user',
      hanzi: textToSend,
      pinyin: localTrans.pinyin || undefined,
      vietnamese: localTrans.vietnamese || undefined
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setIsSending(true);

    try {
      const reply = await generateAiChatReply(
        textToSend,
        activeScenario,
        nextHistory.map((m) => ({ role: m.role, text: m.hanzi }))
      );

      if (reply.isUnclear) {
        soundFx.playWrong();
      } else {
        soundFx.playSuccess();
        onXpEarned(8);
      }

      const aiMsg: ChatMessage = {
        id: userMsgId + 1,
        role: 'ai',
        hanzi: reply.replyHanzi,
        pinyin: reply.replyPinyin,
        vietnamese: reply.replyVietnamese,
        feedback: reply.feedback,
        isUnclear: reply.isUnclear,
        source: reply.source
      };

      setMessages((prev) => [
        ...prev.map((m) =>
          m.id === userMsgId
            ? {
                ...m,
                pinyin: reply.userPinyin || m.pinyin,
                vietnamese: reply.userVietnamese || m.vietnamese,
                isUnclear: reply.isUnclear,
                isVerified: !reply.isUnclear
              }
            : m
        ),
        aiMsg
      ]);
      speakChinese(reply.replyHanzi, speed);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 80);
    } finally {
      setIsSending(false);
    }
  };

  const handleToggleMic = () => {
    if (isListening) {
      recognizerRef.current?.stop();
      return;
    }
    if (!isSpeechRecognitionSupported()) {
      setMicError(
        t(
          'Trình duyệt này chưa hỗ trợ Micro nói tiếng Trung. Bạn có thể gõ Pinyin nhắn tin bên dưới nhé!',
          '当前浏览器不支持中文语音输入，请直接在下方用拼音打字聊天！'
        )
      );
      return;
    }

    setMicError('');
    setIsListening(true);

    const rec = new ChineseSpeechRecognizer(
      (transcript, isFinal) => {
        setInputText(transcript);
        if (isFinal && transcript.trim()) {
          setIsListening(false);
          setMicLevel(0);
          handleSend(transcript);
        }
      },
      (err) => {
        setIsListening(false);
        setMicLevel(0);
        setMicError(err);
      },
      () => {
        setIsListening(false);
        setMicLevel(0);
      },
      undefined,
      { onLevelChange: setMicLevel }
    );

    recognizerRef.current = rec;
    rec.start();
  };

  const handleSaveGeminiKey = () => {
    const trimmed = geminiKey.trim();
    if (trimmed) {
      localStorage.setItem(GEMINI_KEY_STORAGE, trimmed);
    } else {
      localStorage.removeItem(GEMINI_KEY_STORAGE);
    }
    setKeySavedToast(true);
    setTimeout(() => {
      setKeySavedToast(false);
      setShowKeyModal(false);
    }, 900);
  };

  const hasGeminiKey = Boolean(localStorage.getItem(GEMINI_KEY_STORAGE)?.trim());

  return (
    <div className="h-full min-h-0 flex flex-col gap-2 pb-1.5">
      {/* Pinned Top Scenario & Controls Card */}
      <div className="shrink-0 bg-white/90 backdrop-blur-md border border-pink-200/90 rounded-3xl p-3 shadow-md shadow-pink-200/35 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowScenarioMenu((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-xs font-extrabold transition active:scale-95 min-w-0 ${
              showScenarioMenu
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 border-rose-500 text-white shadow-md'
                : 'bg-pink-50/90 hover:bg-pink-100 border-pink-200 text-rose-950'
            }`}
            title={t('Chọn chủ đề trò chuyện', '选择对话场景')}
          >
            <Menu className={`w-3.5 h-3.5 shrink-0 ${showScenarioMenu ? 'text-white' : 'text-rose-500'}`} />
            <span className="text-base shrink-0">{activeScenario.partnerAvatar}</span>
            <span className="truncate">
              {translateScenarioLabel(activeScenario.id, activeScenario.label, lang)}
            </span>
            <ChevronDown
              className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                showScenarioMenu ? 'rotate-180 text-white' : 'text-rose-400'
              }`}
            />
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => setHideHints((v) => !v)}
              className="p-2 rounded-xl bg-pink-50 border border-pink-200 text-rose-600 hover:bg-pink-100"
              title={hideHints ? 'Hiện Pinyin & nghĩa Việt' : 'Che Pinyin & nghĩa Việt'}
            >
              {hideHints ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
            <SpeedMenuButton speed={speed} onChange={setSpeed} size="xs" />
            <button
              onClick={() => switchScenario(activeScenario)}
              className="p-2 rounded-xl bg-pink-50 border border-pink-200 text-rose-600 hover:bg-pink-100"
              title="Bắt đầu lại cuộc trò chuyện"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setShowKeyModal(true)}
              className={`p-2 rounded-xl border ${
                hasGeminiKey
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                  : 'bg-pink-50 border-pink-200 text-rose-600'
              }`}
              title="Cài đặt Gemini AI Key (tùy chọn miễn phí)"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Relative Body Container (Menu 3 gạch nổi đè đậm nét + làm nhạt trang phía dưới) */}
      <div className="relative flex-1 min-h-0 flex flex-col gap-2">
        {showScenarioMenu && (
          <>
            <div
              onClick={() => setShowScenarioMenu(false)}
              className="absolute inset-0 z-20 rounded-3xl bg-pink-50/80 backdrop-blur-[2px] animate-fade-in"
            />
            <div className="absolute top-0 left-0 right-0 z-30 max-h-[78%] overflow-y-auto smooth-scroll bg-white border-2 border-pink-300 rounded-2xl p-1.5 space-y-1 shadow-2xl shadow-rose-900/20 animate-fade-in">
              {CHAT_SCENARIOS.map((sc) => {
                const active = sc.id === activeScenario.id;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => switchScenario(sc)}
                    className={`w-full px-3 py-2 rounded-xl text-left text-xs font-extrabold flex items-center justify-between gap-2 transition ${
                      active
                        ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md'
                        : 'bg-pink-50/75 text-rose-950 hover:bg-pink-100 border border-pink-100'
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span>{sc.icon}</span>
                      <span className="truncate">
                        {translateScenarioLabel(sc.id, sc.label, lang)} ({translatePartnerName(sc.id, sc.partnerName, lang)})
                      </span>
                    </span>
                    {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </>
        )}

      {/* Scrollable Chat Messages Container (cao thoáng như WeChat thật, không có gợi ý đáp án) */}
      <div className="flex-1 min-h-0 bg-white/82 backdrop-blur-md border border-pink-200/90 rounded-3xl p-3.5 shadow-lg shadow-pink-200/35 space-y-3 overflow-y-auto smooth-scroll">
        {messages.map((msg) => {
          const isAi = msg.role === 'ai';
          const showMeta = isAi ? !hideHints : true;
          return (
            <div key={msg.id} className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}>
              <div
                className={`max-w-[88%] rounded-2xl p-3 shadow-sm border ${
                  isAi
                    ? 'bg-white/95 border-pink-200 rounded-tl-sm text-rose-950'
                    : msg.isUnclear
                      ? 'bg-gradient-to-r from-amber-500 to-rose-500 border-amber-300 rounded-tr-sm text-white'
                      : 'bg-gradient-to-r from-pink-400 to-rose-400 border-pink-300 rounded-tr-sm text-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`text-base font-chinese font-bold leading-snug ${
                      isAi ? 'text-rose-950' : 'text-white'
                    }`}
                  >
                    <TappableHanziText
                      text={msg.hanzi}
                      speed={speed}
                      activeTone={isAi ? 'rose' : 'light'}
                    />
                  </div>
                  <button
                    onClick={() => speakChinese(msg.hanzi, speed)}
                    className={`p-1.5 rounded-full shrink-0 ${
                      isAi
                        ? 'bg-pink-50 text-rose-500 hover:bg-pink-100'
                        : 'bg-white/20 text-white hover:bg-white/30'
                    }`}
                    title={isAi ? 'Nghe lại' : 'Nghe lại câu của bạn'}
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {showMeta && (msg.pinyin || msg.vietnamese) && (
                  <div
                    className={`mt-1.5 pt-1.5 border-t space-y-0.5 ${
                      isAi ? 'border-pink-100' : 'border-white/25'
                    }`}
                  >
                    {msg.pinyin && (
                      <p
                        className={`text-xs font-mono font-semibold ${
                          isAi ? 'text-rose-500' : 'text-pink-100'
                        }`}
                      >
                        {msg.pinyin}
                      </p>
                    )}
                    {msg.vietnamese && (
                      <p className={`text-xs ${isAi ? 'text-rose-800' : 'text-white/95'}`}>
                        {msg.vietnamese}
                      </p>
                    )}
                  </div>
                )}

                {!isAi && (msg.isVerified || msg.isUnclear) && (
                  <div className="mt-1.5 flex items-center gap-1 text-[11px] font-bold">
                    {msg.isUnclear ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/25 text-white">
                        <AlertCircle className="w-3 h-3" /> {t('Chưa rõ nghĩa — thử nói lại nhé', '没太听清，请再说一次')}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/20 text-white">
                        <CheckCircle2 className="w-3 h-3" /> {t('Tự nhiên • +8 XP', '表达自然 • +8 XP')}
                      </span>
                    )}
                  </div>
                )}

                {isAi && msg.feedback && (
                  <div className="mt-2 p-2 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-start gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                    <span>{msg.feedback}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isSending && (
          <div className="flex items-start">
            <div className="px-3.5 py-2 rounded-2xl bg-pink-50 border border-pink-200 text-xs font-semibold text-rose-500 animate-pulse">
              {translatePartnerName(activeScenario.id, activeScenario.partnerName, lang)} {t('đang trả lời...', '正在输入...')}
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {micError && (
        <div className="p-2.5 rounded-2xl bg-amber-50/95 border border-amber-300 text-xs text-amber-800 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{micError}</span>
        </div>
      )}

      {isListening && (
        <div className="flex justify-center">
          <LiveMicMeter level={micLevel} />
        </div>
      )}

      {/* Pinned Voice + Pinyin Typing Input Bar */}
      <div className="shrink-0 bg-white/92 backdrop-blur-md border border-pink-200 rounded-2xl p-2 shadow-md flex items-center gap-2">
        <button
          onClick={handleToggleMic}
          className={`p-3 rounded-xl shrink-0 transition active:scale-95 ${
            isListening
              ? 'bg-rose-500 text-white animate-pulse ring-4 ring-rose-300'
              : 'bg-pink-100 text-rose-600 hover:bg-pink-200'
          }`}
          title="Bấm Micro nói tiếng Trung"
        >
          <Mic className="w-5 h-5" />
        </button>

        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && inputText.trim()) handleSend();
          }}
          placeholder={
            isListening
              ? t('Đang nghe giọng bạn nói...', '正在听你说话...')
              : t('Gõ Pinyin / chữ Hán hoặc bấm Micro...', '输入汉字/拼音，或按麦克风开口...')
          }
          className="flex-1 min-w-0 px-3 py-2.5 rounded-xl bg-pink-50/90 border border-pink-200 focus:border-rose-400 focus:bg-white focus:outline-none text-sm font-chinese font-semibold text-rose-950 placeholder:font-sans placeholder-rose-400"
        />

        <button
          onClick={() => handleSend()}
          disabled={!inputText.trim() || isSending}
          className="p-3 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 disabled:opacity-45 text-white shrink-0 shadow-sm active:scale-95 transition"
          title="Gửi tin nhắn"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
      </div>

      {/* Optional Gemini API Key Modal */}
      {showKeyModal && (
        <div className="fixed inset-0 z-50 bg-rose-950/35 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
          <div className="w-full max-w-sm bg-white/95 backdrop-blur-lg border border-pink-200 rounded-3xl p-5 shadow-2xl space-y-3 relative">
            <button
              onClick={() => setShowKeyModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-pink-100 text-rose-500"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-base font-extrabold text-rose-950 pr-6">
              ✨ {t('Nâng cấp AI Chat với Gemini (Miễn phí)', '接入免费 Gemini AI 进阶对话')}
            </h3>
            <p className="text-xs text-rose-700 leading-relaxed">
              {t(
                'Mặc định AI Chat đã chạy miễn phí không cần khóa. Nếu bạn muốn AI trả lời mở rộng vô hạn mọi chủ đề như người thật, hãy lấy API Key miễn phí tại aistudio.google.com rồi dán vào đây (chỉ lưu riêng trên máy bạn):',
                '默认已内置免费对话引擎，无需密钥。如需无限话题自由聊天，可在 aistudio.google.com 免费获取 API Key 粘贴到此处（仅保存在本机）：'
              )}
            </p>
            <input
              type="password"
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              placeholder={t('Dán Gemini API Key (AIza...) hoặc để trống...', '粘贴 Gemini API Key (AIza...) 或留空...')}
              className="w-full px-3.5 py-2.5 rounded-2xl bg-pink-50 border border-pink-200 text-sm text-rose-950 focus:outline-none focus:border-rose-400"
            />
            {keySavedToast && (
              <p className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> {t('Đã lưu cài đặt AI!', 'AI 设置已保存！')}
              </p>
            )}
            <button
              onClick={handleSaveGeminiKey}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold text-sm shadow-md"
            >
              {t('Lưu cài đặt', '保存设置')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
