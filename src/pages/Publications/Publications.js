import React from "react";
import template from "./Publications.jsx";
import { publications, PUBLICATION_KINDS } from "../../services/PublicationsService";
import { usePreferences, usePageTitle } from "../../services/PreferencesService";

const counts = PUBLICATION_KINDS.reduce((totals, kind) => {
  totals[kind] = kind === "all" ? publications.length : publications.filter((p) => p.kind === kind).length;
  return totals;
}, {});

function matches(publication, words) {
  const haystack = `${publication.title} ${publication.authors} ${publication.conference} ${publication.year}`.toLowerCase();
  return words.every((word) => haystack.includes(word));
}

function Publications() {
  const { t, tn } = usePreferences();
  usePageTitle(t("pubs.title"));

  const [query, setQuery] = React.useState("");
  const [kind, setKind] = React.useState("all");

  const filtered = React.useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return publications.filter((p) => (kind === "all" || p.kind === kind) && matches(p, words));
  }, [query, kind]);

  // Keep the order of publications.json inside each year; years newest first.
  const groups = React.useMemo(() => {
    const byYear = new Map();
    filtered.forEach((publication) => {
      const year = publication.yearNumber || "—";
      if (!byYear.has(year)) byYear.set(year, []);
      byYear.get(year).push(publication);
    });
    return [...byYear.entries()]
      .sort(([a], [b]) => (typeof b === "number" ? b : 0) - (typeof a === "number" ? a : 0))
      .map(([year, items]) => ({ year, items }));
  }, [filtered]);

  return template({
    t,
    tn,
    query,
    setQuery,
    kind,
    setKind,
    kinds: PUBLICATION_KINDS.filter((k) => counts[k] > 0),
    counts,
    groups,
    resultCount: filtered.length,
    clear: () => {
      setQuery("");
      setKind("all");
    },
  });
}

export default Publications;
