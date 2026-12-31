export const resumePath = "/resume.pdf";
export const contactEmail = "sautrikroy2006@gmail.com";
export const mergedCounts = { raytrace: 142, evals: 6, cncf: 10 };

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
        outcome: "6 merged evaluation PRs",
        links: [12, 14, 15, 20, 21, 23].map(number => ["#" + number, `https://github.com/RayTrace-Inc/raytrace-evals/pull/${number}`]),
      },
      {
        title: "Explicit final watch boundary",
        problem: "A final adapter run could end without a recorded observation boundary.",
        outcome: "Final watch end recorded and verified on E2B and Modal",
        links: [["#1029", "https://github.com/RayTrace-Inc/RayTrace/pull/1029"]],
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
  {
    id: "headlamp",
    name: "Headlamp",
    label: "4 merged PRs · Kubernetes UI and API",
    accent: "#a3ddcb",
    records: [
      { title: "ClusterTrustBundle test coverage", problem: "Bundle metadata and certificate rendering lacked dedicated detail-view tests.", outcome: "10 tests passed across 2 files", links: [["#9371", "https://github.com/kubernetes-sigs/headlamp/pull/9371"]] },
      { title: "CompositePodGroup test coverage", problem: "Details, parent navigation and missing-spec states lacked dedicated tests.", outcome: "27 tests passed across 3 files", links: [["#9374", "https://github.com/kubernetes-sigs/headlamp/pull/9374"]] },
      { title: "Resource chart test coverage", problem: "CPU, memory, pod and storage charts lacked focused edge-case tests.", outcome: "All tests passed across 2 test files", links: [["#9415", "https://github.com/kubernetes-sigs/headlamp/pull/9415"]] },
      { title: "Scale client for versioned APIs", problem: "Combined namespaced clients omitted the scale subresource.", outcome: "Scale support and version fallback covered by unit tests", links: [["#9938", "https://github.com/kubernetes-sigs/headlamp/pull/9938"]] },
    ],
  },
];

export const openSourceProjects = proofProjects.filter(project => project.id !== "raytrace");

export function openProof(id = "overview") {
  window.dispatchEvent(new CustomEvent("open-proof-work", { detail: id }));
}
