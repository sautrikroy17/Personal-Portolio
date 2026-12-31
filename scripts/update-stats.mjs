import { readFile, writeFile, rename } from 'node:fs/promises';

const file = new URL('../public/stats.json', import.meta.url);
const previous = JSON.parse(await readFile(file, 'utf8'));
const privateRepo = 'RayTrace-Inc/raytrace-evals';
const publicOnly = process.env.PORTFOLIO_STATS_PUBLIC_ONLY === 'true';
const token = process.env.PORTFOLIO_STATS_TOKEN || process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

async function github(path, auth = token) {
  const response = await fetch(new URL(path, 'https://api.github.com'), {
    headers: {
      Accept: 'application/vnd.github+json',
      ...(auth ? { Authorization: `Bearer ${auth}` } : {}),
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    if (response.status === 422 && publicOnly && auth) return github(path, null);
    throw new Error(`GitHub HTTP ${response.status}`);
  }
  return response.json();
}

async function refresh() {
  if (!token) throw new Error('GH_TOKEN is unavailable');
  const repos = {};
  let latestMergedAt = publicOnly ? previous.latestMergedAt : null;
  let latestMergedRef = publicOnly ? previous.latestMergedRef : null;
  for (const repo of Object.keys(previous.repos)) {
    if (publicOnly && repo === privateRepo) {
      repos[repo] = previous.repos[repo];
      continue;
    }
    const query = new URLSearchParams({
      q: `repo:${repo} author:sautrikroy17 is:pr is:merged`,
      sort: 'updated',
      per_page: '100',
    });
    const first = await github('/search/issues?' + query);
    if (first.incomplete_results || !Number.isInteger(first.total_count)) {
      throw new Error(`Incomplete search results for ${repo}`);
    }
    repos[repo] = first.total_count;
    // Search sorts by updated time, so scan the actual merged timestamps across every page.
    // The current portfolio only needs two pages for its largest repository.
    for (let page = 1; page <= Math.ceil(first.total_count / 100); page++) {
      query.set('page', String(page));
      const result = page === 1 ? first : await github('/search/issues?' + query);
      if (result.incomplete_results || result.total_count !== first.total_count ||
          result.items.length !== Math.min(100, first.total_count - (page - 1) * 100)) {
        throw new Error(`Search changed while reading ${repo}`);
      }
      for (const item of result.items) {
        const mergedAt = item.pull_request?.merged_at;
        if (!mergedAt) throw new Error(`Missing merge timestamp for ${repo}#${item.number}`);
        if (!latestMergedAt || mergedAt > latestMergedAt || (mergedAt === latestMergedAt && !latestMergedRef)) {
          latestMergedAt = mergedAt;
          latestMergedRef = { repo, number: item.number };
        }
      }
    }
  }
  const next = { repos, latestMergedAt, latestMergedRef };
  if (JSON.stringify(next) === JSON.stringify(previous)) {
    console.log(publicOnly
      ? 'Verified all public repository totals. Retained the committed private eval total.'
      : 'Verified the committed stats snapshot.');
    return;
  }
  const temporary = new URL('../public/stats.json.tmp', import.meta.url);
  await writeFile(temporary, JSON.stringify(next, null, 2) + '\n');
  await rename(temporary, file);
  console.log('Updated the verified stats snapshot.');
}

try {
  await refresh();
} catch (error) {
  console.log(`Kept the committed stats snapshot (${error.message}).`);
}
