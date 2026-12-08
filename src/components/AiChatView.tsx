import React, { useState, useRef, useEffect } from 'react';
import {
  CHAT_SCENARIOS,
  ChatScenario,
  ChatSuggestion,
  GEMINI_KEY_STORAGE,
  generateAiChatReply
} from '../utils/aiChatEngine';
import {
  speakChinese,
  ChineseSpeechRecognizer,
  isSpeechRecognitionSupported
} from '../utils/speech';
import { soundFx } from '../utils/soundFx';
import {
  Mic,
  Send,
  Volume2,
  Eye,
  EyeOff,
  RotateCcw,
  Sparkles,
  Settings,
  X,
  CheckCircle2,
  Lightbulb,
  AlertCircle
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
  source?: 'gemini' | 'builtin';
}

export const AiChatView: React.FC<AiChatViewProps> = ({ onXpEarned }) => {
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
  const [suggestions, setSuggestions] = useState<ChatSuggestion[]>(
    CHAT_SCENARIOS[0].opening.suggestions
  );
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [hideHints, setHideHints] = useState(false);
  const [speed, setSpeed] = useState<0.85 | 1.0>(1.0);
  const [isListening, setIsListening] = useState(false);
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
    setSuggestions(sc.opening.suggestions);
    setInputText('');
    setMicError('');
    speakChinese(sc.opening.hanzi, speed === 0.85 ? 0.85 : 1.0);
  };

  const handleSend = async (overrideText?: string) => {
    const textToSend = (overrideText ?? inputText).trim();
    if (!textToSend || isSending) return;

    setInputText('');
    setMicError('');

    const userMsg: ChatMessage = {
      id: Date.now(),
      role: 'user',
      hanzi: textToSend
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setIsSending(true);
    soundFx.playSuccess();
    onXpEarned(8);

    const reply = await generateAiChatReply(
      textToSend,
      activeScenario,
      nextHistory.map((m) => ({ role: m.role, text: m.hanzi }))
    );

    const aiMsg: ChatMessage = {
      id: Date.now() + 1,
      role: 'ai',
      hanzi: reply.replyHanzi,
      pinyin: reply.replyPinyin,
      vietnamese: reply.replyVietnamese,
      feedback: reply.feedback,
      source: reply.source
    };

    setMessages((prev) => [...prev, aiMsg]);
    setSuggestions(reply.suggestions || []);
    setIsSending(false);
    speakChinese(reply.replyHanzi, speed === 0.85 ? 0.85 : 1.0);
  };

  const handleToggleMic = () => {
    if (isListening) {
      recognizerRef.current?.stop();
      return;
    }
    if (!isSpeechRecognitionSupported()) {
      setMicError('Trình duyệt này chưa hỗ trợ Micro nói tiếng Trung. Bạn có thể gõ Pinyin nhắn tin bên dưới nhé!');
      return;
    }

    setMicError('');
    setIsListening(true);

    const rec = new ChineseSpeechRecognizer(
      (transcript, isFinal) => {
        setInputText(transcript);
        if (isFinal && transcript.trim()) {
          setIsListening(false);
          handleSend(transcript);
        }
      },
      (err) => {
        setIsListening(false);
        setMicError(err);
      },
      () => {
        setIsListening(false);
      }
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
    <div className="flex flex-col space-y-2.5 pb-6">
      {/* Top Scenario & Controls Card */}
      <div className="bg-white/88 backdrop-blur-md border border-pink-200/90 rounded-3xl p-3.5 shadow-md shadow-pink-200/35 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xl shrink-0">{activeScenario.partnerAvatar}</span>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-rose-950 truncate">
                AI Chat • {activeScenario.partnerName}
              </h3>
              <p className="text-xs text-rose-600 truncate">
                {hasGeminiKey ? '✨ Đang kết nối Gemini AI mở rộng' : '🌸 Chế độ luyện hội thoại miễn phí'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => setHideHints((v) => !v)}
              className="p-2 rounded-xl bg-pink-50 border border-pink-200 text-rose-600 hover:bg-pink-100"
              title={hideHints ? 'Hiện Pinyin & nghĩa Việt' : 'Che Pinyin & nghĩa Việt'}
            >
              {hideHints ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setSpeed((s) => (s === 0.85 ? 1.0 : 0.85))}
              className="px-2 py-1.5 rounded-xl bg-pink-50 border border-pink-200 text-xs font-bold text-rose-700"
              title="Đổi tốc độ đọc"
            >
              {speed === 0.85 ? '0.85x' : '1.0x'}
            </button>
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

        {/* 6 Roleplay Scenario Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {CHAT_SCENARIOS.map((sc) => {
            const active = sc.id === activeScenario.id;
            return (
              <button
                key={sc.id}
                onClick={() => switchScenario(sc)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap border transition active:scale-95 ${
                  active
                    ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white border-pink-300 shadow-sm'
                    : 'bg-pink-50/90 text-rose-700 border-pink-200 hover:bg-pink-100'
                }`}
              >
                {sc.icon} {sc.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-white/82 backdrop-blur-md border border-pink-200/90 rounded-3xl p-3.5 shadow-lg shadow-pink-200/35 space-y-3 min-h-[260px] max-h-[42dvh] overflow-y-auto smooth-scroll">
        {messages.map((msg) => {
          const isAi = msg.role === 'ai';
          return (
            <div key={msg.id} className={`flex flex-col ${isAi ? 'items-start' : 'items-end'}`}>
              <div
                className={`max-w-[88%] rounded-2xl p-3 shadow-sm border ${
                  isAi
                    ? 'bg-white/95 border-pink-200 rounded-tl-sm text-rose-950'
                    : 'bg-gradient-to-r from-pink-400 to-rose-400 border-pink-300 rounded-tr-sm text-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p
                    className={`text-base font-chinese font-bold leading-snug ${
                      isAi ? 'text-rose-950' : 'text-white'
                    }`}
                  >
                    {msg.hanzi}
                  </p>
                  {isAi && (
                    <button
                      onClick={() => speakChinese(msg.hanzi, speed === 0.85 ? 0.85 : 1.0)}
                      className="p-1.5 rounded-full bg-pink-50 text-rose-500 hover:bg-pink-100 shrink-0"
                      title="Nghe lại"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {isAi && !hideHints && (
                  <div className="mt-1.5 pt-1.5 border-t border-pink-100 space-y-0.5">
                    {msg.pinyin && (
                      <p className="text-xs font-mono font-semibold text-rose-500">{msg.pinyin}</p>
                    )}
                    {msg.vietnamese && (
                      <p className="text-xs text-rose-800">{msg.vietnamese}</p>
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
              {activeScenario.partnerName} đang trả lời...
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Quick Reply Suggestions */}
      {suggestions.length > 0 && (
        <div className="bg-white/85 backdrop-blur-md border border-pink-200/90 rounded-2xl p-2.5 shadow-sm space-y-1.5">
          <p className="text-xs font-bold text-rose-600 flex items-center gap-1 px-1">
            <Sparkles className="w-3.5 h-3.5" /> Gợi ý câu đáp (chạm để gửi hoặc tập đọc theo):
          </p>
          <div className="space-y-1.5">
            {suggestions.map((sug, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-2 p-2 rounded-xl bg-pink-50/90 border border-pink-200/80"
              >
                <button
                  onClick={() => handleSend(sug.hanzi)}
                  className="flex-1 text-left min-w-0 active:scale-[0.99]"
                >
                  <p className="text-sm font-chinese font-bold text-rose-950 truncate">{sug.hanzi}</p>
                  {!hideHints && (
                    <p className="text-xs text-rose-600 truncate">
                      {sug.pinyin} • {sug.meaning}
                    </p>
                  )}
                </button>
                <button
                  onClick={() => speakChinese(sug.hanzi, 0.9)}
                  className="p-1.5 rounded-lg bg-white border border-pink-200 text-rose-500 shrink-0"
                  title="Nghe thử gợi ý"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {micError && (
        <div className="p-2.5 rounded-2xl bg-amber-50/95 border border-amber-300 text-xs text-amber-800 flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>{micError}</span>
        </div>
      )}

      {/* Voice + Pinyin Typing Input Bar */}
      <div className="bg-white/92 backdrop-blur-md border border-pink-200 rounded-2xl p-2 shadow-md flex items-center gap-2">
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
          placeholder={isListening ? 'Đang nghe giọng bạn nói...' : 'Gõ Pinyin / chữ Hán hoặc bấm Micro...'}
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
              ✨ Nâng cấp AI Chat với Gemini (Miễn phí)
            </h3>
            <p className="text-xs text-rose-700 leading-relaxed">
              Mặc định AI Chat đã chạy miễn phí không cần khóa. Nếu bạn muốn AI trả lời mở rộng vô hạn mọi chủ đề như người thật, hãy lấy API Key miễn phí tại <strong>aistudio.google.com</strong> rồi dán vào đây (chỉ lưu riêng trên máy bạn):
            </p>
            <input
              type="password"
              value={geminiKey}
              onChange={(e) => setGeminiKey(e.target.value)}
              placeholder="Dán Gemini API Key (AIza...) hoặc để trống..."
              className="w-full px-3.5 py-2.5 rounded-2xl bg-pink-50 border border-pink-200 text-sm text-rose-950 focus:outline-none focus:border-rose-400"
            />
            {keySavedToast && (
              <p className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Đã lưu cài đặt AI!
              </p>
            )}
            <button
              onClick={handleSaveGeminiKey}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold text-sm shadow-md"
            >
              Lưu cài đặt
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
