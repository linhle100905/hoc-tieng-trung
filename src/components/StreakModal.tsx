import React from 'react';
import {
  Flame,
  X,
  CheckCircle2,
  Sparkles,
  RotateCcw,
  HeartCrack,
  Calendar,
  Zap
} from 'lucide-react';
import {
  StreakData,
  STREAK_RECOVER_STUDY_XP,
  STREAK_RECOVER_COST_XP,
  getTodayKey,
  offsetYmd
} from '../utils/srs';
import { useLanguage } from '../utils/i18n';

interface StreakModalProps {
  isOpen: boolean;
  onClose: () => void;
  streakData: StreakData;
  totalXp: number;
  onRestore: (method: 'study' | 'xp') => void;
}

export const StreakModal: React.FC<StreakModalProps> = ({
  isOpen,
  onClose,
  streakData,
  totalXp,
  onRestore
}) => {
  const { lang, t } = useLanguage();

  if (!isOpen) return null;

  const today = getTodayKey();
  const studiedToday = streakData.lastDate === today;
  const hasLostStreak = streakData.lostStreak > 0;
  const studyPct = Math.min(
    100,
    Math.round((streakData.todayXp / STREAK_RECOVER_STUDY_XP) * 100)
  );
  const canRestoreByStudy = streakData.todayXp >= STREAK_RECOVER_STUDY_XP;
  const canRestoreByXp = totalXp >= STREAK_RECOVER_COST_XP;

  // Build 7-day calendar strip (6 days ago -> today)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const ymd = offsetYmd(today, i - 6);
    const dt = new Date(ymd + 'T00:00:00');
    const dow = dt.getDay();
    const labelVi = dow === 0 ? 'CN' : `T${dow + 1}`;
    const labelZh = ['日', '一', '二', '三', '四', '五', '六'][dow];
    const done = streakData.history.includes(ymd) || (ymd === today && studiedToday);
    return {
      ymd,
      label: lang === 'zh' ? labelZh : labelVi,
      isToday: ymd === today,
      done
    };
  });

  return (
    <div className="fixed inset-0 z-50 bg-rose-950/35 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-sm bg-white/95 backdrop-blur-lg border border-pink-200 rounded-3xl p-5 shadow-2xl shadow-pink-300/40 relative max-h-[88dvh] flex flex-col overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-pink-100 text-rose-500 hover:bg-pink-200 z-10"
          title={t('Đóng', '关闭')}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Pinned Top Flame Hero */}
        <div className="shrink-0 text-center pb-3">
          <div
            className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center border-4 border-white shadow-lg ${
              streakData.streak > 0
                ? 'bg-gradient-to-tr from-amber-400 via-orange-400 to-rose-500 shadow-amber-300/50'
                : 'bg-pink-100 border-pink-200 shadow-pink-200/50'
            }`}
          >
            {streakData.streak > 0 ? (
              <Flame className="w-9 h-9 text-white fill-white" />
            ) : (
              <HeartCrack className="w-8 h-8 text-rose-500" />
            )}
          </div>

          <h2 className="text-2xl font-extrabold text-rose-950 mt-2">
            {streakData.streak}{' '}
            <span className="text-base font-bold text-rose-600">
              {t('ngày liên tiếp', '天连胜')}
            </span>
          </h2>

          <div className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border bg-pink-50 border-pink-200">
            {studiedToday ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span className="text-emerald-700">
                  {t(
                    `Hôm nay đã học (+${streakData.todayXp} XP) • Chuỗi được giữ!`,
                    `今日已学习（+${streakData.todayXp} XP）• 连胜已保持！`
                  )}
                </span>
              </>
            ) : (
              <span className="text-amber-700">
                ⏳{' '}
                {streakData.streak > 0
                  ? t(
                      `Hôm nay chưa học! Học 1 bài để tăng lên ${streakData.streak + 1} ngày`,
                      `今日尚未学习！完成练习即可升至 ${streakData.streak + 1} 天`
                    )
                  : hasLostStreak
                  ? t('Chuỗi đã bị mất do bỏ lỡ ngày học', '因漏学一天，连胜已中断')
                  : t('Học bài hoặc ôn từ hôm nay để bắt đầu chuỗi!', '今天开始学习，开启连续打卡！')}
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Middle */}
        <div className="flex-1 min-h-0 overflow-y-auto smooth-scroll space-y-3 pr-0.5">
          {/* Streak Recovery Box (Shown whenever a broken streak is recoverable) */}
          {hasLostStreak && (
            <div className="p-3.5 rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 border-2 border-rose-300 space-y-2.5 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-700">
                  <RotateCcw className="w-4 h-4 text-rose-500 shrink-0" />
                  {t(
                    `Khôi phục chuỗi ${streakData.lostStreak} ngày đã mất`,
                    `恢复已中断的 ${streakData.lostStreak} 天连胜`
                  )}
                </span>
                {streakData.lostDate && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white text-rose-600 border border-pink-200 shrink-0">
                    {streakData.lostDate}
                  </span>
                )}
              </div>

              {/* Method 1: Free recovery by studying 30 XP today */}
              <div className="p-2.5 rounded-xl bg-white/90 border border-pink-200 space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-rose-900 flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    {t('Cách 1: Học bù hôm nay (Miễn phí)', '方式一：今日补学恢复（免费）')}
                  </span>
                  <span className="text-rose-600 shrink-0">
                    {Math.min(streakData.todayXp, STREAK_RECOVER_STUDY_XP)}/{STREAK_RECOVER_STUDY_XP} XP
                  </span>
                </div>
                <div className="w-full h-2 bg-pink-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-amber-400 to-rose-500 rounded-full transition-all"
                    style={{ width: `${studyPct}%` }}
                  />
                </div>
                <button
                  type="button"
                  disabled={!canRestoreByStudy}
                  onClick={() => onRestore('study')}
                  className={`w-full py-2 rounded-xl text-xs font-extrabold transition active:scale-95 ${
                    canRestoreByStudy
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md'
                      : 'bg-pink-50 text-rose-400 border border-pink-200 cursor-not-allowed'
                  }`}
                >
                  {canRestoreByStudy
                    ? t(`✨ Khôi phục chuỗi ${streakData.lostStreak} ngày (Miễn phí)`, `✨ 免费恢复 ${streakData.lostStreak} 天连胜`)
                    : t(
                        `Học thêm ${STREAK_RECOVER_STUDY_XP - streakData.todayXp} XP hôm nay để mở khóa`,
                        `今日再学 ${STREAK_RECOVER_STUDY_XP - streakData.todayXp} XP 即可免费恢复`
                      )}
                </button>
              </div>

              {/* Method 2: Instant restore using 50 accumulated XP */}
              <button
                type="button"
                disabled={!canRestoreByXp}
                onClick={() => onRestore('xp')}
                className={`w-full py-2.5 px-3 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1.5 transition active:scale-95 ${
                  canRestoreByXp
                    ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-md'
                    : 'bg-white/75 text-rose-400 border border-pink-200 cursor-not-allowed'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                {canRestoreByXp
                  ? t(
                      `Cách 2: Dùng ${STREAK_RECOVER_COST_XP} XP khôi phục ngay (Có ${totalXp} XP)`,
                      `方式二：消耗 ${STREAK_RECOVER_COST_XP} XP 立即恢复（现有 ${totalXp} XP）`
                    )
                  : t(
                      `Cách 2: Cần ${STREAK_RECOVER_COST_XP} XP để khôi phục ngay (Có ${totalXp} XP)`,
                      `方式二：需要 ${STREAK_RECOVER_COST_XP} XP 立即恢复（当前 ${totalXp} XP）`
                    )}
              </button>
            </div>
          )}

          {/* 7-Day Activity Calendar */}
          <div className="p-3 rounded-2xl bg-pink-50/90 border border-pink-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-rose-800">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-rose-500" />
                {t('7 ngày gần nhất', '最近 7 天学习记录')}
              </span>
              <span className="text-rose-500">
                {last7Days.filter((d) => d.done).length}/7 {t('ngày', '天')}
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1">
              {last7Days.map((d) => (
                <div key={d.ymd} className="flex flex-col items-center gap-1">
                  <span
                    className={`text-[10.5px] font-bold ${
                      d.isToday ? 'text-rose-600' : 'text-rose-500/80'
                    }`}
                  >
                    {d.label}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center border text-xs font-bold ${
                      d.done
                        ? 'bg-gradient-to-tr from-amber-400 to-rose-500 border-white text-white shadow-sm'
                        : d.isToday
                        ? 'bg-white border-dashed border-rose-400 text-rose-400'
                        : 'bg-white/80 border-pink-200 text-rose-300'
                    }`}
                  >
                    {d.done ? '🔥' : '•'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Streak Rules Summary */}
          <div className="p-3 rounded-2xl bg-white border border-pink-200 text-xs text-rose-800 space-y-1 leading-relaxed">
            <p className="font-bold text-rose-700">{t('📌 Quy tắc chuỗi học mỗi ngày:', '📌 每日连胜规则：')}</p>
            <p>• {t('Mỗi ngày có học (từ vựng, ngữ pháp, lộ trình, phản xạ, SRS) chuỗi tăng +1.', '每天完成任意学习，连胜天数自动 +1。')}</p>
            <p>• {t('Bỏ lỡ 1 ngày không học, chuỗi tự động reset về 0.', '若漏学一整天，连胜将清零。')}</p>
            <p>• {t('Nếu lỡ mất chuỗi, mở lại bảng này để khôi phục miễn phí (học bù 30 XP) hoặc dùng 50 XP.', '若不慎断签，可通过当日补学 30 XP 免费恢复，或消耗 50 XP 立即找回。')}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
