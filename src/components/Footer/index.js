import "./Footer.scss";
import React from "react";
import { usePreferences } from "../../services/PreferencesService";

function Footer() {
  const { t } = usePreferences();
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>© {new Date().getFullYear()} Nathan Gavenski</p>
        <a href="https://github.com/NathanGavenski/NathanGavenski.github.io" target="_blank" rel="noreferrer">
          {t("footer.source")}
        </a>
      </div>
    </footer>
  );
}

export default Footer;
