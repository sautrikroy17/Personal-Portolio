export const resumePath = "/resume.pdf";
export const contactEmail = "sautrikroy2006@gmail.com";
export const mergedCounts = { raytrace: 141, evals: 3, cncf: 6 };

export const proofProjects = [
  {
    id: "raytrace",
    name: "RayTrace",
    label: `${mergedCounts.raytrace + mergedCounts.evals} merged PRs · ${mergedCounts.raytrace} core + ${mergedCounts.evals} evals`,
    accent: "#74cfff",
    records: [
      {
        title: "Linux shell exit attribution",
        problem: "Direct shell exits on E2B and Modal were attributed incorrectly.",
        outcome: "0/12 → 12/12 correct exit attributions",
        links: [["#991", "https://github.com/RayTrace-Inc/RayTrace/pull/991"], ["#994", "https://github.com/RayTrace-Inc/RayTrace/pull/994"]],
      },
      {
        title: "Dataset export integrity",
        problem: "SQLite export silently dropped older records above 2,000 exchanges.",
        outcome: "2,000 → 2,002 of 2,002 tool calls exported",
        links: [["#1006", "https://github.com/RayTrace-Inc/RayTrace/pull/1006"]],
      },
      {
        title: "Secret redaction",
        problem: "Escaped quotes and backslashes could break quoted-secret redaction.",
        outcome: "612 redaction tests passed · 0 failed",
        links: [["#952", "https://github.com/RayTrace-Inc/RayTrace/pull/952"]],
      },
      {
        title: "Hermes Agent integration",
        problem: "Hermes needed isolated execution, bridge routing, host launch and tool classification.",
        outcome: "15 files · 26 Node.js + 44 Python tests passed",
        links: [["#481", "https://github.com/RayTrace-Inc/RayTrace/pull/481"]],
      },
      {
        title: "Background service evaluations",
        problem: "Service recovery claims needed verification against actual process lifecycles.",
        outcome: "3 merged evaluation PRs",
        links: [["#12", "https://github.com/RayTrace-Inc/raytrace-evals/pull/12"], ["#14", "https://github.com/RayTrace-Inc/raytrace-evals/pull/14"], ["#15", "https://github.com/RayTrace-Inc/raytrace-evals/pull/15"]],
      },
    ],
  },
  {
    id: "prometheus",
    name: "Prometheus",
    label: "1 merged PR · UI regression",
    accent: "#ffad80",
    records: [{ title: "Backspace handling", problem: "Backspace triggered removal when the state multiselect was empty.", outcome: "Empty-selection guard · 4/4 unit tests passed", links: [["#20811", "https://github.com/prometheus/prometheus/pull/20811"]] }],
  },
  {
    id: "jaeger",
    name: "Jaeger UI",
    label: "3 merged PRs · OTLP test fixtures",
    accent: "#76dbe6",
    records: [
      { title: "Virtualized trace timeline", problem: "Timeline tests depended on legacy trace generators.", outcome: "OTLP fixtures · 83/83 tests passed", links: [["#4972", "https://github.com/jaegertracing/jaeger-ui/pull/4972"]] },
      { title: "Trace logs", problem: "Logs tests depended on legacy trace transformation.", outcome: "OTLP fixtures · 14/14 tests passed", links: [["#4973", "https://github.com/jaegertracing/jaeger-ui/pull/4973"]] },
      { title: "Trace diff graph", problem: "Diff graph tests still imported legacy trace fixtures.", outcome: "OTLP fixtures · 11/11 tests passed", links: [["#4974", "https://github.com/jaegertracing/jaeger-ui/pull/4974"]] },
    ],
  },
  {
    id: "opentelemetry",
    name: "OpenTelemetry JS",
    label: "1 merged PR · Node.js SDK",
    accent: "#a0b9ff",
    records: [{ title: "Custom ID generators", problem: "startNodeSdk() could not accept custom trace/span ID generators.", outcome: "Custom ID generator supported · 276 SDK tests passed", links: [["#7461", "https://github.com/open-telemetry/opentelemetry-js/pull/7461"]] }],
  },
  {
    id: "grafana",
    name: "Grafana Scenes",
    label: "1 merged PR · v9.5.0 release",
    accent: "#ffc283",
    records: [{ title: "Panel configuration migration", problem: "Plugin switches could lose field configuration and leave a stale data cache.", outcome: "75 tests passed · shipped in v9.5.0 as sole credited author", links: [["#1736", "https://github.com/grafana/scenes/pull/1736"], ["Release", "https://github.com/grafana/scenes/releases/tag/v9.5.0"]] }],
  },
];

export function openProof(id = "overview") {
  window.dispatchEvent(new CustomEvent("open-proof-work", { detail: id }));
}
