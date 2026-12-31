const fallbackRepos = {
  "RayTrace-Inc/RayTrace": 142,
  "RayTrace-Inc/raytrace-evals": 6,
  "kubernetes-sigs/headlamp": 4,
  "jaegertracing/jaeger-ui": 3,
  "prometheus/prometheus": 1,
  "open-telemetry/opentelemetry-js": 1,
  "grafana/scenes": 1,
};

const repos = { ...fallbackRepos };
export let latestMergedAt = "2026-12-31T04:23:08Z";

export function repoMergedCount(repo) {
  return repos[repo];
}

export const mergedCounts = {
  get raytrace() { return repos["RayTrace-Inc/RayTrace"]; },
  get evals() { return repos["RayTrace-Inc/raytrace-evals"]; },
  get cncf() {
    return repos["kubernetes-sigs/headlamp"] + repos["jaegertracing/jaeger-ui"] +
      repos["prometheus/prometheus"] + repos["open-telemetry/opentelemetry-js"] + repos["grafana/scenes"];
  },
};

export async function loadPortfolioStats() {
  try {
    const response = await fetch("/stats.json", {
      cache: "no-cache",
      signal: AbortSignal.timeout(350),
    });
    if (!response.ok) return;
    const snapshot = await response.json();
    const repoNames = Object.keys(fallbackRepos);
    if (!repoNames.every(repo =>
      Number.isSafeInteger(snapshot?.repos?.[repo]) && snapshot.repos[repo] >= 0
    )) return;

    const date = snapshot.latestMergedAt;
    if (date !== null && (typeof date !== "string" || !Number.isFinite(Date.parse(date)))) return;

    // Hydrate one complete snapshot before the first render.
    for (const repo of repoNames) repos[repo] = snapshot.repos[repo];
    latestMergedAt = date;
  } catch {
    // Slow, unavailable or malformed responses leave the baked-in totals intact.
  }
}
