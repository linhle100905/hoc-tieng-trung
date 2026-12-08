import React, { useState } from 'react';
import {
  User,
  registerAccount,
  loginAccount,
  logoutAccount,
  requestPasswordReset,
  updateAccountDisplayName,
  saveProgressToCloud,
  extractUsername,
  formatFirebaseAuthError
} from '../utils/firebase';
import {
  X,
  User as UserIcon,
  Lock,
  Eye,
  EyeOff,
  Cloud,
  CheckCircle2,
  LogOut,
  Sparkles,
  RefreshCw,
  AlertCircle,
  Edit3
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  syncStatus: 'idle' | 'syncing' | 'synced' | 'error';
  syncError: string;
  stats: {
    unlockedLevel: number;
    completedChaptersCount: number;
    totalXp: number;
    streakDays: number;
    masteredCount: number;
  };
  onForceSync: () => Promise<void>;
  onProfileUpdated: (newName: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  user,
  syncStatus,
  syncError,
  stats,
  onForceSync,
  onProfileUpdated
}) => {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Profile edit state
  const [editingName, setEditingName] = useState(false);
  const [newDisplayName, setNewDisplayName] = useState('');

  if (!isOpen) return null;

  const resetMessages = () => {
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleSubmitAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    resetMessages();

    if (mode === 'register' && password !== confirmPassword) {
      setErrorMsg('Mật khẩu nhập lại không khớp.');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'forgot') {
        await requestPasswordReset(resetEmail);
        setSuccessMsg(
          'Đã gửi link đặt lại mật khẩu về Email của bạn! Hãy kiểm tra Hộp thư đến (hoặc mục Thư rác/Spam) nhé.'
        );
        return;
      }
      if (mode === 'register') {
        await registerAccount(displayName, username, password);
        setSuccessMsg('Tạo tài khoản thành công! Đã đồng bộ tiến độ lên đám mây.');
      } else {
        await loginAccount(username, password);
        setSuccessMsg('Đăng nhập thành công! Đang đồng bộ tiến độ của bạn.');
      }
      setPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 900);
    } catch (err: any) {
      setErrorMsg(formatFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSaveName = async () => {
    if (!user) return;
    resetMessages();
    setLoading(true);
    try {
      await updateAccountDisplayName(user, newDisplayName);
      onProfileUpdated(newDisplayName.trim());
      setEditingName(false);
      setSuccessMsg('Đã cập nhật tên hiển thị!');
    } catch (err: any) {
      setErrorMsg(formatFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    resetMessages();
    setLoading(true);
    try {
      await saveProgressToCloud(user!).catch(() => {});
      await logoutAccount();
      onClose();
    } catch (err: any) {
      setErrorMsg(formatFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  // =========================================================================
  // LOGGED-IN ACCOUNT PROFILE VIEW
  // =========================================================================
  if (user) {
    const shownName = user.displayName || extractUsername(user) || 'Học viên';
    const userHandle = extractUsername(user);
    const initialLetter = shownName.charAt(0).toUpperCase();

    return (
      <div className="fixed inset-0 z-50 bg-rose-950/35 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
        <div className="w-full max-w-sm bg-white/95 backdrop-blur-lg border border-pink-200 rounded-3xl p-5 shadow-2xl shadow-pink-300/40 relative space-y-4">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-pink-100 text-rose-500 hover:bg-pink-200"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Avatar & Name */}
          <div className="flex flex-col items-center text-center pt-1">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-pink-400 to-rose-400 text-white text-2xl font-extrabold flex items-center justify-center shadow-lg shadow-pink-300/50 border-4 border-white">
              {initialLetter}
            </div>

            {editingName ? (
              <div className="mt-3 flex items-center gap-1.5 w-full max-w-[260px]">
                <input
                  type="text"
                  value={newDisplayName}
                  onChange={(e) => setNewDisplayName(e.target.value)}
                  placeholder="Tên hiển thị mới..."
                  className="flex-1 px-3 py-1.5 rounded-xl bg-pink-50 border border-pink-300 text-sm font-bold text-rose-950 focus:outline-none focus:border-rose-400"
                />
                <button
                  onClick={handleSaveName}
                  disabled={loading}
                  className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 text-white text-xs font-bold"
                >
                  Lưu
                </button>
              </div>
            ) : (
              <div className="mt-2.5 flex items-center gap-1.5">
                <h3 className="text-lg font-extrabold text-rose-950">{shownName}</h3>
                <button
                  onClick={() => {
                    setNewDisplayName(shownName);
                    setEditingName(true);
                  }}
                  className="p-1 rounded-lg bg-pink-50 text-rose-500 hover:bg-pink-100"
                  title="Đổi tên hiển thị"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <p className="text-xs font-mono text-rose-500">@{userHandle}</p>

            {/* Cloud Sync Status Pill */}
            <div
              className={`mt-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                syncStatus === 'error'
                  ? 'bg-rose-50 text-rose-700 border-rose-300'
                  : 'bg-emerald-50 text-emerald-700 border-emerald-200'
              }`}
            >
              <Cloud className="w-3.5 h-3.5" />
              {syncStatus === 'syncing'
                ? 'Đang đồng bộ Cloud...'
                : syncStatus === 'error'
                ? 'Chưa đồng bộ được Cloud'
                : 'Đã đồng bộ Safari • App • Laptop'}
            </div>
          </div>

          {/* Account Stats */}
          <div className="grid grid-cols-3 gap-2">
            <div className="p-2.5 rounded-2xl bg-pink-50 border border-pink-200 text-center">
              <p className="text-base font-extrabold text-rose-600 whitespace-nowrap">Ải {Math.min(stats.unlockedLevel, 24)}</p>
              <p className="text-[11px] text-rose-600/80 whitespace-nowrap">{stats.completedChaptersCount}/96 chương</p>
            </div>
            <div className="p-2.5 rounded-2xl bg-pink-50 border border-pink-200 text-center">
              <p className="text-base font-extrabold text-rose-600 whitespace-nowrap">{stats.totalXp}</p>
              <p className="text-[11px] text-rose-600/80 whitespace-nowrap">Tổng XP</p>
            </div>
            <div className="p-2.5 rounded-2xl bg-pink-50 border border-pink-200 text-center">
              <p className="text-base font-extrabold text-rose-600 whitespace-nowrap">{stats.streakDays} ngày</p>
              <p className="text-[11px] text-rose-600/80 whitespace-nowrap">Chuỗi học</p>
            </div>
          </div>

          {(errorMsg || syncError) && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-300 text-xs text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{errorMsg || syncError}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-xs text-emerald-800 flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2 pt-1">
            <button
              onClick={async () => {
                resetMessages();
                setLoading(true);
                try {
                  await onForceSync();
                  setSuccessMsg('Đã đồng bộ dữ liệu lên Cloud mới nhất!');
                } finally {
                  setLoading(false);
                }
              }}
              disabled={loading}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 text-white font-bold text-sm shadow-md shadow-pink-200/60 flex items-center justify-center gap-2 active:scale-95 transition"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Đồng bộ tiến độ ngay
            </button>

            <button
              onClick={handleLogout}
              disabled={loading}
              className="w-full py-2.5 rounded-2xl bg-pink-50 hover:bg-pink-100 border border-pink-200 text-rose-700 font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition"
            >
              <LogOut className="w-4 h-4" /> Đăng xuất tài khoản
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // LOGIN / REGISTER VIEW (REAL APP EXPERIENCE)
  // =========================================================================
  return (
    <div className="fixed inset-0 z-50 bg-rose-950/35 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-sm bg-white/95 backdrop-blur-lg border border-pink-200 rounded-3xl p-5 shadow-2xl shadow-pink-300/40 relative max-h-[90dvh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-pink-100 text-rose-500 hover:bg-pink-200"
          title="Đóng"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center mb-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-pink-400 to-rose-400 flex items-center justify-center text-white text-2xl font-extrabold shadow-lg shadow-pink-300/50">
            中
          </div>
          <h2 className="text-lg font-extrabold text-rose-950 mt-2.5">
            {mode === 'login'
              ? 'Đăng nhập học tiếp'
              : mode === 'register'
              ? 'Tạo tài khoản học mới'
              : 'Khôi phục mật khẩu'}
          </h2>
          <p className="text-xs text-rose-600 mt-0.5">
            {mode === 'forgot'
              ? 'Nhập Gmail đã đăng ký để nhận link tạo mật khẩu mới'
              : 'Đồng bộ tiến độ tự động giữa Safari, App iPhone & Laptop'}
          </p>
        </div>

        {/* Mode Switcher Tabs (ẩn khi đang ở màn hình Quên mật khẩu) */}
        {mode !== 'forgot' && (
          <div className="grid grid-cols-2 gap-1 p-1 bg-pink-50 rounded-2xl border border-pink-200 mb-4">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                resetMessages();
              }}
              className={`py-2 rounded-xl text-xs font-bold transition ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm'
                  : 'text-rose-600 hover:text-rose-900'
              }`}
            >
              Đăng nhập
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                resetMessages();
              }}
              className={`py-2 rounded-xl text-xs font-bold transition ${
                mode === 'register'
                  ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm'
                  : 'text-rose-600 hover:text-rose-900'
              }`}
            >
              Đăng ký mới
            </button>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmitAuth} className="space-y-3">
          {mode === 'forgot' ? (
            <div>
              <label className="block text-xs font-bold text-rose-800 mb-1">
                Email đã đăng ký tài khoản
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-rose-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="Ví dụ: tenban@gmail.com"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl bg-pink-50/90 border border-pink-200 focus:border-rose-400 focus:bg-white focus:outline-none text-sm font-semibold text-rose-950 placeholder-rose-400"
                />
              </div>
              <p className="text-xs text-rose-500 mt-1.5 leading-relaxed">
                💡 Hệ thống Firebase sẽ gửi link đặt lại mật khẩu trực tiếp vào Gmail này.
              </p>
            </div>
          ) : (
            <>
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-rose-800 mb-1">Tên hiển thị của bạn</label>
                  <div className="relative">
                    <Sparkles className="w-4 h-4 text-rose-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Ví dụ: Linh xinh"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl bg-pink-50/90 border border-pink-200 focus:border-rose-400 focus:bg-white focus:outline-none text-sm font-semibold text-rose-950 placeholder-rose-400"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-rose-800 mb-1">
                  {mode === 'register'
                    ? 'Tên tài khoản hoặc Gmail (khuyên dùng Gmail để quên còn lấy lại được)'
                    : 'Tên tài khoản hoặc Gmail'}
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-rose-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    autoCapitalize="none"
                    autoCorrect="off"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Ví dụ: linh05 hoặc tenban@gmail.com"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl bg-pink-50/90 border border-pink-200 focus:border-rose-400 focus:bg-white focus:outline-none text-sm font-semibold text-rose-950 placeholder-rose-400"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-1">
                  <label className="block text-xs font-bold text-rose-800 whitespace-nowrap">
                    Mật khẩu (tối thiểu 6 ký tự)
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setResetEmail(username.includes('@') ? username : '');
                        setMode('forgot');
                        resetMessages();
                      }}
                      className="text-[11px] font-bold text-rose-500 hover:text-rose-700 underline whitespace-nowrap shrink-0"
                    >
                      Quên mật khẩu?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-rose-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Nhập mật khẩu..."
                    className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-pink-50/90 border border-pink-200 focus:border-rose-400 focus:bg-white focus:outline-none text-sm font-semibold text-rose-950 placeholder-rose-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-400 hover:text-rose-600 p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-rose-800 mb-1">Nhập lại mật khẩu</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-rose-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Nhập lại mật khẩu..."
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-2xl bg-pink-50/90 border border-pink-200 focus:border-rose-400 focus:bg-white focus:outline-none text-sm font-semibold text-rose-950 placeholder-rose-400"
                    />
                  </div>
                </div>
              )}
            </>
          )}

          {errorMsg && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-300 text-xs text-rose-800 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-xs text-emerald-800 flex items-center gap-2 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 disabled:opacity-60 text-white font-extrabold text-sm shadow-lg shadow-pink-300/50 active:scale-95 transition"
          >
            {loading
              ? 'Đang xử lý...'
              : mode === 'forgot'
              ? 'Gửi link đặt lại mật khẩu'
              : mode === 'login'
              ? 'Đăng nhập ngay'
              : 'Tạo tài khoản & Lưu tiến độ'}
          </button>

          {mode === 'forgot' && (
            <button
              type="button"
              onClick={() => {
                setMode('login');
                resetMessages();
              }}
              className="w-full py-2 text-xs font-bold text-rose-600 hover:text-rose-800"
            >
              ← Quay lại đăng nhập
            </button>
          )}
        </form>

        <button
          type="button"
          onClick={onClose}
          className="w-full mt-3 py-2 text-xs font-semibold text-rose-500 hover:text-rose-700"
        >
          Để sau, học thử ngay trên máy này →
        </button>
      </div>
    </div>
  );
};
