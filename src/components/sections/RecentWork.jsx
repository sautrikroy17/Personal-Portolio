import { ArrowUpRight } from "lucide-react";

const shipped = [
  { date: "2026-12-31", label: "Dec 31", repo: "RayTrace", note: "Explicit final watch boundary", pulls: [[1029, "RayTrace-Inc/RayTrace"]] },
  { date: "2026-12-30", label: "Dec 30", repo: "raytrace-evals", pulls: [[20, "RayTrace-Inc/raytrace-evals"], [21, "RayTrace-Inc/raytrace-evals"], [23, "RayTrace-Inc/raytrace-evals"]] },
  { date: "2026-12-30", label: "Dec 30", repo: "Headlamp", note: "Scale client and test coverage", pulls: [[9371, "kubernetes-sigs/headlamp"], [9374, "kubernetes-sigs/headlamp"], [9415, "kubernetes-sigs/headlamp"], [9938, "kubernetes-sigs/headlamp"]] },
  { date: "2026-12-29", label: "Dec 29", repo: "Grafana Scenes", note: "SSH-signed commits", pulls: [[1736, "grafana/scenes"]] },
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
