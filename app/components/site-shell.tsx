"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useCopy, useLanguage } from "./language";

const navigation = [
  {
    group: { en: "Company", ar: "الشركة" },
    items: [
      { href: "/", index: "00", en: "Overview", ar: "نظرة عامة" },
      { href: "/company", index: "01", en: "Company", ar: "الشركة" },
      { href: "/systems", index: "02", en: "Systems", ar: "الأنظمة" },
      { href: "/origin", index: "03", en: "Origin", ar: "الأصل" },
      { href: "/message", index: "M1", en: "Message", ar: "الرسالة" },
    ],
  },
  {
    group: { en: "Evidence", ar: "الدليل" },
    items: [
      { href: "/work", index: "P1", en: "Work", ar: "الأعمال" },
    ],
  },
  {
    group: { en: "Reference", ar: "المرجع" },
    items: [
      { href: "/identity", index: "04", en: "Identity", ar: "الهوية" },
      { href: "/docs", index: "05", en: "Docs", ar: "الوثائق" },
    ],
  },
];

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const skipLabel = useCopy("Skip to content", "انتقل إلى المحتوى");
  const menuLabel = useCopy("Open navigation", "افتح قائمة التنقل");
  const closeLabel = useCopy("Close navigation", "أغلق قائمة التنقل");
  const privateLabel = useCopy("Launch build", "نسخة الإطلاق");
  const statusLabel = useCopy("Website not deployed", "الموقع غير منشور");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="site-frame">
      <a className="skip-link" href="#content">
        {skipLabel}
      </a>

      <header className="mobile-bar">
          <Link
            className="mobile-brand"
            href="/"
            aria-label="QIDMU home"
            onClick={() => setMenuOpen(false)}
          >
          QIDMU
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? closeLabel : menuLabel}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <aside className={`side-rail ${menuOpen ? "is-open" : ""}`}>
        <div className="rail-header">
          <Link
            className="brand-lockup"
            href="/"
            aria-label="QIDMU home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-word">QIDMU</span>
            <span className="brand-seal ugaritic" aria-hidden="true">
              𐎖𐎄𐎎
            </span>
          </Link>
          <p className="brand-descriptor">
            {useCopy("AI-native systems company", "شركة أنظمة مولودة من الذكاء")}
          </p>
        </div>

        <nav className="rail-navigation" aria-label="Primary navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.group.en}>
              <p className="nav-group-label">
                {language === "ar" ? group.group.ar : group.group.en}
              </p>
              {group.items.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    className={`nav-item ${active ? "is-active" : ""}`}
                    href={item.href}
                    key={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{item.index}</span>
                    <strong>{language === "ar" ? item.ar : item.en}</strong>
                    <i aria-hidden="true">↗</i>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="rail-footer">
          <div className="build-status">
            <span className="status-pulse" />
            <div>
              <strong>{privateLabel}</strong>
              <small>{statusLabel} · BUILD 03</small>
            </div>
          </div>
          <button
            className="language-switch"
            type="button"
            onClick={toggleLanguage}
            aria-label={
              language === "en" ? "Switch to Arabic" : "Switch to English"
            }
          >
            <span>{language === "en" ? "العربية" : "English"}</span>
            <i>{language === "en" ? "AR" : "EN"}</i>
          </button>
        </div>
      </aside>

      {menuOpen ? (
        <button
          className="rail-backdrop"
          type="button"
          aria-label={closeLabel}
          onClick={() => setMenuOpen(false)}
        />
      ) : null}

      <main className="site-main" id="content">
        {children}
        <footer className="site-footer">
          <Link href="/" className="footer-wordmark">
            QIDMU
          </Link>
          <p>
            {useCopy(
              "AI-native systems · Damascus / Worldwide",
              "أنظمة مولودة من الذكاء · دمشق / العالم",
            )}
          </p>
          <span>© 2026</span>
        </footer>
      </main>
    </div>
  );
}
