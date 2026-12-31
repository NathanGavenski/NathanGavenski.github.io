import template from "./Experiences.jsx";
import sections, { intro } from "../../content/experience";
import { usePreferences, usePageTitle } from "../../services/PreferencesService";

function Experiences() {
  const { t, pick } = usePreferences();
  usePageTitle(t("exp.title"));
  return template({ t, pick, sections, intro });
}

export default Experiences;
