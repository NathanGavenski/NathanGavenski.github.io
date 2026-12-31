import React from "react";
import { useLocation } from "react-router-dom";
import template from "./Header.jsx";
import { usePreferences } from "../../services/PreferencesService";

function Header() {
  const preferences = usePreferences();
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [compact, setCompact] = React.useState(false);
  const headerRef = React.useRef(null);
  const innerRef = React.useRef(null);
  const { pathname } = useLocation();
  const { lang, scalePercent } = preferences;

  // The menu button replaces the full header whenever the links and settings don't fit on
  // one line. Measured rather than set by a breakpoint, so it holds for any text size or language.
  const measure = React.useCallback(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    if (!header || !inner) return;
    header.classList.remove("site-header--compact");
    // The settings sit at the end of the line; it fits if they stay inside the content box.
    const prefs = inner.querySelector(".prefs");
    const contentRight = inner.getBoundingClientRect().right - parseFloat(getComputedStyle(inner).paddingRight);
    const overflows = prefs.getBoundingClientRect().right > contentRight + 1;
    header.classList.toggle("site-header--compact", overflows);
    setCompact(overflows);
  }, []);

  React.useLayoutEffect(measure, [measure, lang, scalePercent]);

  React.useEffect(() => {
    let width = 0;
    const observer = new ResizeObserver(([entry]) => {
      if (Math.abs(entry.contentRect.width - width) < 1) return;
      width = entry.contentRect.width;
      measure();
    });
    observer.observe(headerRef.current);
    if (document.fonts) document.fonts.ready.then(measure);
    return () => observer.disconnect();
  }, [measure]);

  React.useEffect(() => {
    if (!compact) setMenuOpen(false);
  }, [compact]);

  // Close the small-screen menu after navigating.
  React.useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // The site uses hash routing, so "#main" would be read as a route: move focus instead.
  const skipToContent = (event) => {
    event.preventDefault();
    const main = document.getElementById("main");
    if (main) main.focus();
  };

  return template({
    ...preferences,
    menuOpen,
    compact,
    headerRef,
    innerRef,
    toggleMenu: () => setMenuOpen((open) => !open),
    skipToContent,
  });
}

export default Header;
