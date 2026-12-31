import React from "react";
import template from "./Publication.jsx";
import { usePreferences } from "../../services/PreferencesService";

function Publication({ value, level = 3 }) {
  const { t } = usePreferences();
  const [copied, setCopied] = React.useState(false);

  React.useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyBibtex = () => {
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(value.bibtex).then(() => setCopied(true)).catch(() => {});
  };

  return template({ publication: value, level, t, copied, copyBibtex });
}

export default Publication;
