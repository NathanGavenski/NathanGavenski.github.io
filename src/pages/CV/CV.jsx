import "./CV.scss";
import React from "react";

function template({ t, pdfUrl, viewerUrl }) {
  return (
    <div className="container cv-page">
      <header className="page-header cv-page__header">
        <div>
          <h1>{t("cv.title")}</h1>
          <p>{t("cv.intro")}</p>
        </div>
        <div className="cv-page__actions">
          <a className="button" href={pdfUrl} download="Nathan-Gavenski-CV.pdf">{t("cv.download")}</a>
          <a className="button button--quiet" href={viewerUrl} target="_blank" rel="noreferrer">{t("cv.open")}</a>
        </div>
      </header>
      <iframe className="cv-page__frame" src={viewerUrl} title={t("cv.frame")} />
    </div>
  );
}

export default template;
