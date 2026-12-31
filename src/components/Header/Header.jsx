import "./Header.scss";
import React from "react";
import { Link, NavLink } from "react-router-dom";
import { UnitedKingdomFlag, BrazilFlag } from "./Flags";

const links = [
  { to: "/", label: "nav.home", end: true },
  { to: "/publications", label: "nav.publications" },
  { to: "/experience", label: "nav.experience" },
  { to: "/awards", label: "nav.awards" },
  { to: "/CV", label: "nav.cv" },
];

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <g stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
      </g>
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path
        d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function template({
  t, theme, toggleTheme, lang, setLang,
  scalePercent, canShrink, canGrow, shrinkText, growText, resetText,
  menuOpen, compact, headerRef, innerRef, toggleMenu, skipToContent,
}) {
  const themeLabel = theme === "dark" ? t("prefs.toLight") : t("prefs.toDark");

  return (
    <header ref={headerRef} className={"site-header" + (compact ? " site-header--compact" : "")}>
      <a className="skip-link" href="#main" onClick={skipToContent}>{t("skip")}</a>
      <div ref={innerRef} className="container site-header__inner">
        <Link to="/" className="brand">Nathan Gavenski</Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={toggleMenu}
        >
          {menuOpen ? t("nav.close") : t("nav.menu")}
        </button>

        <div id="site-menu" className={"site-menu" + (menuOpen ? " is-open" : "")}>
          <nav aria-label={t("nav.label")}>
            <ul className="nav-list">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} end={link.end} className="nav-link">
                    {t(link.label)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="prefs" role="group" aria-label={t("prefs.label")}>
            <div className="prefs__group" role="group" aria-label={t("prefs.language")}>
              <button
                type="button"
                lang="en-GB"
                title="English (UK)"
                aria-label="English (UK)"
                aria-pressed={lang === "en-GB"}
                onClick={() => setLang("en-GB")}
              >
                <UnitedKingdomFlag />
              </button>
              <button
                type="button"
                lang="pt-BR"
                title="Português (Brasil)"
                aria-label="Português (Brasil)"
                aria-pressed={lang === "pt-BR"}
                onClick={() => setLang("pt-BR")}
              >
                <BrazilFlag />
              </button>
            </div>

            <div className="prefs__group" role="group" aria-label={t("prefs.textSize")}>
              <button
                type="button"
                className="text-size text-size--down"
                onClick={shrinkText}
                disabled={!canShrink}
                aria-label={t("prefs.textSmaller")}
                title={t("prefs.textSmaller")}
              >
                A<span aria-hidden="true">−</span>
              </button>
              <button
                type="button"
                className="text-size__value"
                onClick={resetText}
                aria-label={t("prefs.textReset", { size: scalePercent })}
                title={t("prefs.textReset", { size: scalePercent })}
              >
                {scalePercent}%
              </button>
              <button
                type="button"
                className="text-size text-size--up"
                onClick={growText}
                disabled={!canGrow}
                aria-label={t("prefs.textLarger")}
                title={t("prefs.textLarger")}
              >
                A<span aria-hidden="true">+</span>
              </button>
            </div>

            <button
              type="button"
              className="prefs__theme"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default template;
