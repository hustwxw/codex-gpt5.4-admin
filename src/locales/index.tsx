import { ConfigProvider } from 'antd';
import enUS from 'antd/locale/en_US';
import zhCN from 'antd/locale/zh_CN';
import zhTW from 'antd/locale/zh_TW';
import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import enUSMessages from './en-US';
import zhCNMessages from './zh-CN';
import zhTWMessages from './zh-TW';

export type AppLocale = 'zh-CN' | 'zh-TW' | 'en-US';

type MessageValues = Record<string, string | number>;

interface LocaleContextValue {
  locale: AppLocale;
  setLocale: (nextLocale: AppLocale) => void;
  t: (id: string, values?: MessageValues) => string;
}

const LOCALE_STORAGE_KEY = 'frame_admin_locale';

const messages = {
  'zh-CN': zhCNMessages,
  'zh-TW': zhTWMessages,
  'en-US': enUSMessages,
} as const;

const antdLocales = {
  'zh-CN': zhCN,
  'zh-TW': zhTW,
  'en-US': enUS,
} as const;

const LocaleContext = createContext<LocaleContextValue | null>(null);

const isLocale = (value: string | null): value is AppLocale =>
  value === 'zh-CN' || value === 'zh-TW' || value === 'en-US';

const getInitialLocale = (): AppLocale => {
  if (typeof window === 'undefined') {
    return 'zh-CN';
  }

  const storedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);

  if (isLocale(storedLocale)) {
    return storedLocale;
  }

  const browserLocale = window.navigator.language.toLowerCase();

  if (browserLocale.startsWith('en')) {
    return 'en-US';
  }

  if (browserLocale.startsWith('zh-tw') || browserLocale.startsWith('zh-hk') || browserLocale.startsWith('zh-mo')) {
    return 'zh-TW';
  }

  return 'zh-CN';
};

const formatMessage = (template: string, values?: MessageValues) => {
  if (!values) {
    return template;
  }

  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
};

export const AppLocaleProvider = ({ children }: { children: ReactNode }) => {
  const [locale, setLocaleState] = useState<AppLocale>(getInitialLocale);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }

    document.documentElement.lang = locale;
  }, [locale]);

  const value: LocaleContextValue = {
    locale,
    setLocale: setLocaleState,
    t: (id, values) => {
      const localeMessages = messages[locale] as Record<string, string>;
      const template = localeMessages[id] ?? id;
      return formatMessage(template, values);
    },
  };

  return (
    <LocaleContext.Provider value={value}>
      <ConfigProvider locale={antdLocales[locale]}>{children}</ConfigProvider>
    </LocaleContext.Provider>
  );
};

export const useAppIntl = () => {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error('useAppIntl must be used within AppLocaleProvider');
  }

  return context;
};

export const localeOptions: { label: string; value: AppLocale }[] = [
  {
    label: '简体中文',
    value: 'zh-CN',
  },
  {
    label: '繁體中文',
    value: 'zh-TW',
  },
  {
    label: 'English',
    value: 'en-US',
  },
];
