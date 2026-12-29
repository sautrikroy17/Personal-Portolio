import { ArrowUpRight } from "lucide-react";

const shipped = [
  { date: "2026-12-29", label: "Dec 29", repo: "Grafana Scenes", note: "SSH-signed commits", pulls: [[1736, "grafana/scenes"]] },
  { date: "2026-12-28", label: "Dec 28", repo: "raytrace-evals", pulls: [[12, "RayTrace-Inc/raytrace-evals"], [14, "RayTrace-Inc/raytrace-evals"], [15, "RayTrace-Inc/raytrace-evals"]] },
  { date: "2026-12-24", label: "Dec 24", repo: "Prometheus", pulls: [[20811, "prometheus/prometheus"]] },
  { date: "2026-12-11", label: "Dec 11", repo: "RayTrace", note: "Hermes Agent · 15 files", pulls: [[481, "RayTrace-Inc/RayTrace"]] },
];

export default function RecentWork() {
  return (
    <section className="recent-work" aria-labelledby="shipped-recently">
      <header>
        <h3 id="shipped-recently">Shipped recently</h3>
        <p>December 2026 · Merge dates in IST</p>
      </header>
      <ul className="recent-work-list">
        {shipped.map(({ date, label, repo, note, pulls }) => (
          <li key={repo}>
            <time dateTime={date}>{label}</time>
            <strong>{repo}</strong>
            <div className="recent-work-pulls">
              {pulls.map(([number, path]) => (
                <a key={number} href={`https://github.com/${path}/pull/${number}`} target="_blank" rel="noreferrer"
                  aria-label={`${repo} pull request ${number}`}>
                  #{number}<ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
            {note && <small>{note}</small>}
          </li>
        ))}
      </ul>
    </section>
  );
}
