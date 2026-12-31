import "./RepoStats.scss";
import React from "react";
import { getRepoSummary } from "../../services/GitHubService";
import { usePreferences } from "../../services/PreferencesService";

const languageColours = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  "Jupyter Notebook": "#DA5B0B",
};

// Live numbers from GitHub. Renders nothing if GitHub can't be reached.
function RepoStats({ repoUrl }) {
  const { tn, t } = usePreferences();
  const [summary, setSummary] = React.useState(null);

  React.useEffect(() => {
    let cancelled = false;
    getRepoSummary(repoUrl)
      .then((data) => {
        if (!cancelled) setSummary(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [repoUrl]);

  if (!summary) return null;

  const figures = [
    tn("repo.stars", summary.stars),
    tn("repo.forks", summary.forks),
    tn("repo.issues", summary.openIssues),
  ];
  if (summary.contributors) figures.push(tn("repo.contributors", summary.contributors));

  const shown = summary.languages.filter((language) => language.share >= 1);

  return (
    <div className="repo-stats">
      <ul className="repo-stats__figures">
        {figures.map((figure) => <li key={figure}>{figure}</li>)}
      </ul>
      {shown.length > 0 && (
        <div className="repo-stats__languages">
          <div className="repo-stats__bar" aria-hidden="true">
            {shown.map((language) => (
              <span
                key={language.name}
                style={{ width: `${language.share}%`, background: languageColours[language.name] || "var(--dot)" }}
              />
            ))}
          </div>
          <ul className="repo-stats__legend" aria-label={t("repo.languages")}>
            {shown.map((language) => (
              <li key={language.name}>
                <span
                  className="repo-stats__swatch"
                  aria-hidden="true"
                  style={{ background: languageColours[language.name] || "var(--dot)" }}
                />
                {language.name} {Math.round(language.share)}%
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RepoStats;
