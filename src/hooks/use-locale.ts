import { useSyncExternalStore, useCallback } from "react";
import { getLocale, setLocale, t, getAvailableLocales, type Locale, type TranslationKey } from "@/lib/i18n";

let listeners: (() => void)[] = [];

function subscribe(cb: () => void) {
  listeners.push(cb);
  return () => {
    listeners = listeners.filter((l) => l !== cb);
  };
}

function emitChange() {
  listeners.forEach((l) => l());
}

export function useLocale() {
  const locale = useSyncExternalStore(subscribe, getLocale);

  const changeLocale = useCallback((l: Locale) => {
    setLocale(l);
    emitChange();
  }, []);

  const translate = useCallback(
    (key: TranslationKey) => t(key),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale]
  );

  return { locale, setLocale: changeLocale, t: translate, availableLocales: getAvailableLocales() };
}
