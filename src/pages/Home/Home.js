import template from "./Home.jsx";
import home, { selectedPublications } from "../../content/home";
import { publications, findByTitles } from "../../services/PublicationsService";
import { usePreferences, usePageTitle } from "../../services/PreferencesService";

const selected = findByTitles(selectedPublications);

function Home() {
  const { t, lang } = usePreferences();
  usePageTitle(null);
  return template({ t, copy: home[lang], selected, total: publications.length });
}

export default Home;
