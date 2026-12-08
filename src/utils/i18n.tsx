import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type AppLang = 'vi' | 'zh';

export const APP_LANG_STORAGE = 'app_language';

interface LanguageContextValue {
  lang: AppLang;
  setLang: (next: AppLang) => void;
  toggleLang: () => void;
  t: (vi: string, zh: string) => string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'vi',
  setLang: () => {},
  toggleLang: () => {},
  t: (vi) => vi
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<AppLang>(() => {
    try {
      const saved = localStorage.getItem(APP_LANG_STORAGE);
      return saved === 'zh' ? 'zh' : 'vi';
    } catch {
      return 'vi';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(APP_LANG_STORAGE, lang);
    } catch {
      // ignore storage quota errors
    }
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'vi';
  }, [lang]);

  const setLang = useCallback((next: AppLang) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'vi' ? 'zh' : 'vi'));
  }, []);

  const t = useCallback(
    (vi: string, zh: string) => (lang === 'zh' ? zh : vi),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

/** Translate common difficulty labels from lesson chapters */
export function translateDifficultyLabel(label: string | undefined, lang: AppLang): string {
  if (!label || lang === 'vi') return label || '';
  const map: Record<string, string> = {
    'Cơ bản': '基础',
    'Dễ': '简单',
    'Vận dụng': '应用',
    'Trung bình': '中等',
    'Thực hành': '实战',
    'Nâng cao': '进阶',
    'Tổng hợp': '综合',
    'Phản xạ': '反应'
  };
  return map[label] || label;
}

/** Translate AI Chat scenario short labels */
export function translateScenarioLabel(id: string, fallback: string, lang: AppLang): string {
  if (lang === 'vi') return fallback;
  const map: Record<string, string> = {
    free: '自由聊天',
    restaurant: '餐厅点菜',
    shopping: '逛街购物',
    travel: '问路旅游',
    wechat: '微信聊天',
    business: '职场商务'
  };
  return map[id] || fallback;
}

/** Translate AI Chat partner display names */
export function translatePartnerName(id: string, fallback: string, lang: AppLang): string {
  if (lang === 'vi') return fallback;
  const map: Record<string, string> = {
    free: '小美（中国朋友）',
    restaurant: '餐厅服务员',
    shopping: '淘宝店主',
    travel: '当地热心人',
    wechat: '微信好友',
    business: '商务伙伴'
  };
  return map[id] || fallback;
}
