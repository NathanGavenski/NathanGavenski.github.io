import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import template from "./Presentation.jsx";
import { usePreferences, usePageTitle } from "../../services/PreferencesService";

function Presentation() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = usePreferences();
  const publication = location.state || {};
  const presentation = publication.presentation;
  usePageTitle(publication.title || t("pub.slides"));

  const [slidesUrl, setSlidesUrl] = React.useState(null);
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!presentation || !presentation.slides) {
      navigate("/publications");
      return;
    }
    import(`../../assets/slides/${presentation.slides}`)
      .then((module) => setSlidesUrl(module.default))
      .catch(() => navigate("/publications"));
  }, [presentation, navigate]);

  React.useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyBibtex = () => {
    if (!publication.bibtex || !navigator.clipboard) return;
    navigator.clipboard.writeText(publication.bibtex).then(() => setCopied(true)).catch(() => {});
  };

  return template({ t, publication, slidesUrl, copied, copyBibtex });
}

export default Presentation;
