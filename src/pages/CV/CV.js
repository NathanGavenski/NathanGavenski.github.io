import template from "./CV.jsx";
import { usePreferences, usePageTitle } from "../../services/PreferencesService";

// The CV is served from the master branch, so updating src/assets/CV.pdf there updates this page.
const pdfUrl = "https://raw.githubusercontent.com/nathangavenski/nathangavenski.github.io/refs/heads/master/src/assets/CV.pdf";
const viewerUrl = `https://mozilla.github.io/pdf.js/web/viewer.html?file=${pdfUrl}#pagemode=none&zoom=page-width`;

function CV() {
  const { t } = usePreferences();
  usePageTitle(t("cv.title"));
  return template({ t, pdfUrl, viewerUrl });
}

export default CV;
