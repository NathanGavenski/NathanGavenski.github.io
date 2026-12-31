import template from "./Awards.jsx";
import sections from "../../content/awards";
import { usePreferences, usePageTitle } from "../../services/PreferencesService";

function Awards() {
  const { t, pick } = usePreferences();
  usePageTitle(t("awards.title"));
  return template({ t, pick, sections });
}

export default Awards;
