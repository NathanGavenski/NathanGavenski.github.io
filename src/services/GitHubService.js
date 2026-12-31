const headers = { Accept: "application/vnd.github.v3+json" };

// GitHub allows 60 unauthenticated requests an hour, so keep answers for the visit.
async function cachedJson(url) {
  const key = `github:${url}`;
  try {
    const saved = window.sessionStorage.getItem(key);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    // Storage unavailable: fall through to the network.
  }

  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`GitHub responded ${response.status}`);
  const data = await response.json();

  try {
    window.sessionStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    // Ignore quota or availability errors.
  }
  return data;
}

export async function getRepoSummary(repoUrl) {
  const repoPath = repoUrl.replace("https://github.com/", "").replace(/\/$/, "");
  const repo = await cachedJson(`https://api.github.com/repos/${repoPath}`);

  const [languages, contributors] = await Promise.all([
    cachedJson(repo.languages_url).catch(() => ({})),
    cachedJson(`${repo.contributors_url}?per_page=100`).catch(() => []),
  ]);

  const total = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0);
  const languageShares = Object.entries(languages)
    .map(([name, bytes]) => ({ name, share: total ? (bytes / total) * 100 : 0 }))
    .sort((a, b) => b.share - a.share);

  return {
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    openIssues: repo.open_issues_count,
    contributors: Array.isArray(contributors) ? contributors.length : null,
    languages: languageShares,
  };
}
