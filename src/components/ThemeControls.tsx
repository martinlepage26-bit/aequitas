"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { DEFAULT_THEME, THEME_STORAGE_KEY, isThemeMode, type ThemeMode } from "../ui/workbenchTheme";
import styles from "./workbench-shell.module.css";

function storedTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeMode(stored)) return stored;
  } catch { /* private mode */ }
  return DEFAULT_THEME;
}

export default function ThemeControls({ locale }: { locale: string }) {
  const t = useTranslations("chrome");
  const pathname = usePathname();
  const appearance = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (appearance.current) appearance.current.value = storedTheme();
  }, []);

  function chooseTheme(next: ThemeMode) {
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_STORAGE_KEY, next); } catch { /* private mode */ }
  }

  function chooseLocale(nextLocale: string) {
    if (nextLocale === locale) return;
    const target = new URL(window.location.href);
    target.pathname = pathname === "/" ? `/${nextLocale}` : pathname.replace(`/${locale}`, `/${nextLocale}`);
    const next = target.searchParams.get("next");
    if (next?.startsWith(`/${locale}/`)) target.searchParams.set("next", `/${nextLocale}/${next.slice(locale.length + 2)}`);
    // A document navigation updates both the document language and the locale cookie.
    window.location.assign(target.href);
  }

  return (
    <div className={styles.filters}>
      <label className={styles.toolbarField} htmlFor="appearance">
        <span>{t("appearance")}</span>
        <select id="appearance" ref={appearance} defaultValue={DEFAULT_THEME} onChange={(event) => chooseTheme(event.target.value as ThemeMode)}>
          <option value="light">{t("light")}</option>
          <option value="dark">{t("dark")}</option>
        </select>
      </label>
      <label className={styles.toolbarField} htmlFor="language">
        <span>{t("language")}</span>
        <select id="language" value={locale} onChange={(event) => chooseLocale(event.target.value)}>
          <option value="en-CA">{t("english")}</option>
          <option value="fr-CA">{t("french")}</option>
        </select>
      </label>
    </div>
  );
}
