// ============================================================
// KUBMIN PAGE — All content data
// ============================================================

export const meta = {
  title: "Kubmin — Kubernetes cost, energy and carbon by release",
  description:
    "Your deploy passed. What got worse? Kubmin compares estimated cost, energy and carbon for every image version on Kubernetes, then ranks what to fix.",
};

export const links = {
  app: "https://kubmin.ksctl.com",
  discord: "https://discord.ksctl.com",
  kepler: "https://sustainable-computing.io/",
  gsf: "https://sci.greensoftware.foundation/",
  otel: "https://opentelemetry.io/",
  blog: "https://dipankar-das.com/blog/kubelet-config-rabbit-hole-sizing-kubernetes-nodes/",
};

// ---- HERO ----
export const hero = {
  productName: "kubmin",
  logo: "/kubmin-logo-purple.svg",
  heading: "Your deploy passed.",
  accent: "What got worse?",
  explain: "Kubmin compares the estimated cost, energy and carbon of every image version you run in Kubernetes, then ranks fixes by estimated impact.",
  cta: { text: "Start free", href: links.app },
  secondaryCta: { text: "Compare Redis versions", href: "#demo" },
  // § same measurements as productDemo.bench below
  chart: {
    workload: "redis",
    metric: "Energy / container-hour",
    before: "8.2.1",
    after: "8.4.0",
    note: "Real Redis benchmark, 5 h on 8.2.1 and 6 h on 8.4.0. The curve is illustrative.",
  },
  changes: [
    { name: "Energy", delta: "+40%", range: "0.0072 → 0.0101 kWh", worse: true },
    { name: "CPU (P95)", delta: "+63%", range: "149m → 243m", worse: true },
    { name: "Est. cost / hr", delta: "−23%", range: "$0.0388 → $0.0297", worse: false },
  ],
  sections: [
    { name: "Product tour", href: "#features" },
    { name: "Energy & carbon", href: "#energy" },
    { name: "Setup", href: "#setup" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
  ],
};

// ---- RELEASE SIMULATOR ----
export const releaseSimulator = {
  heading: "Your pipeline stops at deploy.",
  headingAccent: "Kubmin starts there.",
  lead: "You pick the workloads. Kubmin turns each release into five answers your team can act on.",
  nodes: ["Your cluster", "Kubmin", "Next release"],
  legend: { tracked: "Workloads you pick", untracked: "Not tracked" },
  privacy: "Kubmin receives only metrics about the workloads you pick. Data from the rest never leaves your cluster.",
  sceneLabel:
    "Isometric drawing. Three of the nine workloads in your cluster are highlighted as the ones you picked. They feed Kubmin, which returns five results: cost, energy, carbon, a version comparison and ranked fixes. The fixes lead to your next release.",
  // § Redis values match productDemo.bench; the placement value matches coreFeatures 02c
  results: [
    {
      question: "What does it cost to run?",
      name: "Estimated cost",
      change: "−23%",
      range: "$0.0388 → $0.0297 / hour",
      body: "An hourly cost estimate for each image version. Redis 8.4.0 came out cheaper than 8.2.1. A cost chart alone would stop here and call it a win.",
      link: { text: "See a version profile", href: "#feature-deep-profile" },
    },
    {
      question: "How much energy does it use?",
      name: "Energy (SEI)",
      change: "+40%",
      range: "0.0072 → 0.0101 kWh",
      body: "The same upgrade used 40% more energy per container-hour. Track it per request, job or transaction to see whether a release does the same work with less.",
      link: { text: "Why energy matters", href: "#energy" },
    },
    {
      question: "How much carbon does it emit?",
      name: "Carbon (SCI)",
      change: "−4%",
      range: "6.48 → 6.23 gCO₂e",
      body: "Carbon per container-hour fell slightly while energy rose. You need both numbers to judge a release, so Kubmin shows them together.",
      link: { text: "Explore the reference data", href: "#explore" },
    },
    {
      question: "What changed between versions?",
      name: "CPU (P95)",
      change: "+63%",
      range: "149m → 243m",
      body: "CPU, memory, energy, carbon and cost for every version you track, side by side. The regression has a version number, so you know where to look.",
      link: { text: "See the full comparison", href: "#feature-version-comparison" },
    },
    {
      question: "What should we fix first?",
      name: "Placement fix",
      change: "−33.6%",
      range: "cost share, one workload",
      body: "Idle replicas, oversized limits and better placement become one list, ranked by estimated monthly savings. Your team decides what goes into the next release.",
      link: { text: "See Quick Wins", href: "#feature-quick-wins" },
    },
  ],
  alsoTitle: "Also included",
  also: [
    "Region and instance comparison",
    "Idle workload detection",
    "Use your observability stack, or let Kubmin deploy one",
    "One helm command, no kubeconfig shared",
  ],
  note: "Cost, energy, carbon and CPU: real Redis benchmark, 8.2.1 → 8.4.0, energy and carbon per container-hour. The placement fix is a separate example. Costs are estimates, not invoices.",
};

// ---- PROBLEM STATEMENT ----
export const problemStatement = {
  label: "The Problem",
  heading: "A green pipeline can hide runtime regressions.",
  headingAccent: "runtime regressions",
  prompt: "Which image version raised estimated workload cost, energy per unit of work, or idle waste? Billing totals don't isolate it.",
  promptAccent: "Which image version",
  summary: "Three gaps Kubmin closes after deployment.",
  problems: [
    {
      title: "Green Tests, Costlier Runtime",
      body: "Tests check behavior before deploy. Kubmin compares CPU, memory, energy, and estimated workload cost after each version runs.",
    },
    {
      title: "Your Workload, Your Numbers",
      body: "Generic calculators start with assumptions. Kubmin uses your cluster, region, instance types, and workload telemetry to build a runtime cost estimate.",
    },
    {
      title: "Every Metric, Per Unit of Work",
      body: "CPU alone cannot show efficiency. Kubmin normalizes energy and carbon by requests, jobs, transactions, or your own functional unit, with estimated workload cost alongside.",
    },
  ],
};

// ---- PRODUCT DEMO ----
export const productDemo = {
  label: "See It In Action",
  heading: "Three Redis versions. Same workload.",
  headingAccent: "Wildly different efficiency.",
  body: "Same benchmark, three image versions. Kubmin exposes the tradeoffs across CPU, memory, energy, SCI, SEI, and estimated workload cost.",
  repoLink: {
    label: "reproduce this demo yourself",
    href: "https://github.com/ksctl/kubmin-demos/tree/main/redis-8-4-version-compare",
  },
  // § every value is read from public/kubmin/compare-redis-casestudy.webp
  bench: {
    label: "Isometric drawing of three towers, one for each Redis version. Their heights compare the reading you pick. The exact readings are listed below.",
    pickLabel: "Choose what to compare",
    versions: ["8.2.1", "8.4.0", "8.6.1"],
    choices: [
      {
        name: "Cost", hint: "estimated, per hour", values: [0.0388, 0.0297, 0.0389],
        verdict: "8.4.0 is the cheapest to run.",
        detail: "The other two cost almost a third more. If you stopped here, you would pick it.",
      },
      {
        name: "SEI", hint: "energy per container-hour", values: [0.007197, 0.010104, 0.007419],
        verdict: "8.4.0 also uses the most energy.",
        detail: "Cheapest does not mean most efficient. A cost chart alone would never show you this.",
      },
      {
        name: "SCI", hint: "carbon per container-hour", values: [6.4843, 6.2319, 6.4055],
        verdict: "Carbon barely moves.",
        detail: "SEI jumped 40% on 8.4.0, yet its SCI is the lowest of the three. That is why Kubmin shows you both.",
      },
    ],
    detailsLabel: "Show exact readings",
    readings: [
      { name: "Cost estimate, per hour", display: ["$0.0388", "$0.0297", "$0.0389"] },
      { name: "SEI, kWh per container-hour", display: ["0.007197", "0.010104", "0.007419"] },
      { name: "CPU, P95", display: ["149m", "243m", "152m"] },
      { name: "SCI, gCO₂e per container-hour", display: ["6.4843", "6.2319", "6.4055"] },
      { name: "Energy recorded, kWh", display: ["0.006503", "0.008454", "0.006446"] },
      { name: "Memory, MiB P95", display: ["15.6", "15.7", "16.0"] },
    ],
    footnote: "14 measured hours in total: 5 h on 8.2.1, 6 h on 8.4.0, 3 h on 8.6.1. Lower is better. Costs are estimates, not invoices.",
    source: { text: "See the original in Kubmin", href: "#feature-version-comparison" },
  },
  insight:
    "CPU alone misses the tradeoff. Redis 8.4.0 recorded the highest P95 CPU at 243m yet the lowest median cost estimate at $0.0297/hr. Redis 8.2.1 recorded 149m CPU but $0.0388/hr. Kubmin puts cost estimates, energy, and efficiency side by side.",
  caption:
    "One reproducible workload. The same release-level view for every version you track.",
  cta: { text: "Try It On Your Workloads", href: links.app },
};

// ---- CORE FEATURES (five chapters) ----
export const coreFeatures = {
  label: "The capability index",
  heading: "What kubmin does.",
  headingAccent: "does.",
  sideLabel: "The kubmin moat",
  description:
    "Five capabilities, one release ledger: estimated workload cost, energy, and carbon by image version in your environment.",
  crossRef: {
    text: "per measurement unit · see ch. 03b",
    href: "#measurement-unit",
  },
  features: [
    {
      id: "deep-profile",
      chapter: "02a",
      title: "Image Version Deep Profile",
      tag: "the full runtime footprint",
      body: "Open any image tag to see hourly SCI, SEI, energy, CPU, memory, and its runtime cost estimate since Kubmin first observed it.",
      metric: "hourly SCI · SEI · kWh · estimated $",
      hasCrossRef: true,
      screenshot: {
        src: "/kubmin/workload-detail-hourly.webp",
        width: 2476,
        height: 2204,
        alt: "Kubmin hourly profile for Redis 8.2.1 showing SCI, SEI, energy, carbon, and P95 utilization",
        browserUrl: "kubmin.ksctl.com/workloads/details",
      },
    },
    {
      id: "version-comparison",
      chapter: "02b",
      title: "Version-over-Version Comparison",
      tag: "runtime evidence per release",
      body: "Compare image versions after they run. Kubmin puts estimated workload cost, CPU, and memory beside energy efficiency per request, job, or transaction.",
      metric: "found +63% CPU between Redis tags",
      hasCrossRef: true,
      screenshot: {
        src: "/kubmin/compare-redis-casestudy.webp",
        width: 2716,
        height: 2624,
        alt: "Kubmin image-version comparison showing SEI, SCI, and energy per tracked version",
        browserUrl: "kubmin.ksctl.com/workloads/compareall",
      },
    },
    {
      id: "placement-intelligence",
      chapter: "02c",
      title: "Placement & Region Intelligence",
      tag: "see the tradeoff before you move",
      body: "Compare instance types and regions by estimated workload cost, grid carbon intensity, renewable-energy share, and embodied carbon.",
      metric: "33.6% lower cost share on one workload",
      hasCrossRef: false,
      screenshot: {
        src: "/kubmin/workload-optimization-instancetype.webp",
        width: 2476,
        height: 2204,
        alt: "Kubmin region recommendation comparing estimated workload cost and grid carbon intensity",
        browserUrl: "kubmin.ksctl.com/workloads/analyse",
      },
    },
    {
      id: "quick-wins",
      chapter: "02d",
      title: "Quick Wins, Ranked by Impact",
      tag: "estimated savings, not just alerts",
      body: "Turn idle replicas, overprovisioned limits, and placement options into a ranked list of estimated monthly savings.",
      metric: "ranked by estimated $/mo",
      hasCrossRef: false,
      screenshot: {
        src: "/kubmin/workload-analyse-quickwins.webp",
        width: 2504,
        height: 2198,
        alt: "Kubmin Quick Wins showing ranked estimated savings and kubectl commands",
        browserUrl: "kubmin.ksctl.com/workloads/analyse",
      },
    },
    {
      id: "guided-observability",
      chapter: "02e",
      title: "Guided Observability",
      tag: "bring your stack or create one",
      body: "Keep Prometheus, Tempo, Loki, and Grafana, or let Kubmin deploy what is missing. OpenTelemetry and Kepler feed one release-level view of estimated workload cost and energy.",
      metric: "prometheus · tempo · loki · grafana · otel",
      hasCrossRef: false,
      screenshot: {
        src: "/kubmin/guided-observability.webp",
        width: 3000,
        height: 2298,
        alt: "Kubmin add-cluster wizard — pick a distribution, then connect existing observability backends or let Kubmin deploy the missing pieces",
        browserUrl: "kubmin.ksctl.com/kubernetes-cluster/import",
      },
    },
  ],
};

// ---- EXPLORE (transparency) ----
export const explore = {
  label: "interlude · ch. 02f · explore",
  heading: "Transparency,",
  headingAccent: "built in.",
  intro:
    "Explore opens the reference data behind Kubmin's carbon and placement math: grid carbon intensity, renewable share, data-centre PUE, and embodied emissions for every region and instance type. Each value carries its dataset, method, and year. No black-box scores.",
  screenshots: [
    {
      src: "/kubmin/explore-summary.webp",
      width: 2870,
      height: 2800,
      alt: "Kubmin Explore summary showing cleanest and median grid intensity, renewable share, and data-centre PUE",
      browserUrl: "kubmin.ksctl.com/explore?tab=summary",
      caption: "Summary · cleanest, median, renewable share, PUE",
    },
    {
      src: "/kubmin/explore-region.webp",
      width: 2776,
      height: 2274,
      alt: "Kubmin Explore regions tab listing cloud regions by grid carbon intensity and renewable share",
      browserUrl: "kubmin.ksctl.com/explore?tab=regions",
      caption: "Regions · where your runners run, and how every region of the same provider compares",
    },
    {
      src: "/kubmin/explore-instance-type.webp",
      width: 2776,
      height: 2274,
      alt: "Kubmin Explore instance types tab with embodied emissions and their source per instance type",
      browserUrl: "kubmin.ksctl.com/explore?tab=instances",
      caption: "Instance types · embodied emissions with source, method, and dataset year",
    },
  ],
};

// ---- WHY ENERGY ----
export const whyEnergy = {
  displayHeading: {
    line1: { text: "CPU tracks", accent: "activity." },
    line2: { text: "Energy reveals", accent: "consumption." },
  },
  intro:
    "CPU tells you how busy a workload was, not how much useful work it completed. Put CPU, energy, and requests on the same timeline and idle loops, polling, and zero-work periods stand out.",
  kepler:
    "Kubmin uses Kepler — a CNCF project — for container-level energy attribution. Kepler reads hardware counters when available and uses hardware-trained models when they are not, which is common in cloud environments.",
  metricsIntro: "That energy feeds two different metrics:",
  metrics: [
    {
      name: "SCI",
      full: "Software Carbon Intensity",
      description:
        "the ISO/IEC 21031:2024 standard for carbon emissions per functional unit. SCI combines energy, carbon intensity, and embodied emissions within the declared software boundary.",
    },
    {
      name: "SEI",
      full: "Software Energy Intensity",
      description:
        "a provisional GSF pre-draft metric for facility energy per functional unit, with IT energy adjusted by PUE. SEI excludes grid carbon intensity and is not part of ISO/IEC 21031.",
    },
  ],
  combined:
    "Together, runtime cost estimates, SCI, SEI, and energy trends show efficiency and carbon impact in one view.",
  exhibit: {
    figLabel: "fig. 03 · one node, 24 hours",
    figMeta: "utilization vs energy vs work",
    bandLabel: ["idle baseline", "zero work · energy still used"],
    legend: [
      { key: "energy", label: "energy — demand over time" },
      { key: "cpu", label: "cpu — resource activity" },
      { key: "work", label: "requests served — useful work" },
    ],
    caption:
      "CPU and energy move together, but energy does not fall to zero when requests stop. Nodes still power memory, system services, and the platform. Divide that baseline by work completed and idle waste becomes visible.",
  },
  accuracyNote:
    "Energy is observed from hardware counters where available and modeled elsewhere. Compare like-for-like workloads, infrastructure, sampling windows, and model versions; treat modeled values as estimates, not meter-grade measurements.",
};

// ---- MEASUREMENT UNITS (interlude) ----
export const measurementUnit = {
  label: "interlude · ch. 03b",
  heading: "An hourly cost estimate is generic.",
  headingAccent: "Per request, it's yours.",
  // made-up numbers to teach the idea: 10 Wh over 100 requests, 15 Wh over 300
  explainer: {
    title: "What is a functional unit?",
    body: "One piece of useful work that you choose to count: a request, a job or a transaction. It turns \"how much did we use?\" into \"how much did each one take?\"",
    switchLabel: "Choose how to compare the two releases",
    label:
      "Isometric drawing of two releases. Release A uses 10 watt-hours for 100 requests, or 0.10 each. Release B uses 15 watt-hours for 300 requests, or 0.05 each.",
    views: [
      { id: "total", name: "Total energy", says: "Release B uses 50% more energy. It looks like a step backwards." },
      { id: "each", name: "Per request", says: "Release B also handled three times the requests, so each one took half the energy." },
    ],
    releases: [
      { key: "a", name: "Release A", total: "10 Wh", each: "0.10 Wh each", blocks: 4 },
      { key: "b", name: "Release B", total: "15 Wh", each: "0.05 Wh each", blocks: 12 },
    ],
    note: "Each small block is 25 requests. Example numbers, not measured data.",
  },
  intro:
    "Define the work your app does — request, job, transaction, or custom metric — with one annotation. Kubmin returns energy, SCI, and SEI per unit, with its workload cost estimate alongside.",
  sciNote:
    "ISO/IEC 21031:2024 calls this the functional unit — R in the SCI formula. Kubmin calls it your measurement unit and computes each result beside the workload from cluster energy, carbon, and pricing inputs.",
  unitsLabel: "declare work in your own vocabulary",
  units: ["request", "transaction", "job", "container-hour", "custom"],
  annotationTitle: "one annotation on your workload",
  annotationFile: "deployment.yaml",
  prLink: {
    label: "see how we added it to the Redis demo · PR #1",
    href: "https://github.com/ksctl/kubmin-demos/pull/1",
  },
  annotation: `kubmin.ksctl.com/measure: |
  version: 1
  containers:
    webserver:
      unit: container-hour
    api:
      unit: request
      scope: pod
      metric: http_requests_total
      match:
        pod: $KUBMIN_POD_NAME
        container: $KUBMIN_CONTAINER_NAME`,
  outputsTitle: "what you read back, per release",
  outputs: [
    { value: "kWh / request", note: "SEI — energy per measurement unit (PUE-adjusted)" },
    { value: "gCO₂e / request", note: "SCI — carbon per measurement unit" },
    { value: "$ / hour", note: "estimated workload cost" },
  ],
  insightCharts: {
    heading: "Two metrics. Two questions.",
    headingAccent: "Two questions.",
    intro:
      "Same workload, same moment; only the grid changes. SCI moves. SEI doesn't. Here's why.",
    charts: [
      {
        id: "sci",
        label: "SCI · carbon per request",
        tag: "gCO₂e / request",
        legend: [
          { key: "grid", label: "grid carbon intensity — where you run" },
          { key: "sci", label: "SCI — follows the grid" },
        ],
        caption:
          "The grid gets cleaner, so SCI falls. SCI includes where you run: carbon per request within the declared software boundary.",
        takeaway:
          "How carbon-efficient is this release? A cleaner grid or a more efficient image can both improve SCI.",
      },
      {
        id: "sei",
        label: "SEI · energy per request",
        tag: "kWh / request",
        legend: [
          { key: "grid", label: "grid carbon intensity — excluded from SEI" },
          { key: "sei", label: "SEI — energy per functional unit" },
        ],
        caption:
          "SEI stays flat because grid carbon is not part of the metric. It tracks facility energy per request.",
        takeaway:
          "Did this release use more energy for the same work? SEI isolates energy efficiency from the grid.",
      },
    ],
  },
};

// ---- HOW IT WORKS ----
export const howItWorks = {
  label: "Get Started",
  heading: "Three steps to",
  headingAccent: "release intelligence",
  steps: [
    {
      title: "Add a Kubernetes Cluster as a Runner",
      body: "Pick EKS, AKS, GKE Standard, k3s, or kubeadm and run one helm command. It installs the Kubmin controller; Kubmin never needs your kubeconfig or cloud credentials.",
    },
    {
      title: "Choose Your Observability Path",
      body: "Connect Prometheus, Tempo, Loki, and Grafana, or let Kubmin deploy what is missing. The controller installs the Kubmin agent, Kepler, and OpenTelemetry Collector for you.",
    },
    {
      title: "Run a Release. See What Changed.",
      body: "Point your apps at Kubmin's in-cluster OTLP gRPC or HTTP endpoint. Kubmin compares image versions and ranks changes in estimated workload cost, energy, and resource efficiency.",
    },
  ],
  // § same facts as the FAQ: "What does the Kubmin controller install?"
  scene: {
    title: "What goes into your cluster",
    intro: "The plain blocks are your apps. Everything else is lettered.",
    label:
      "Isometric drawing of your cluster. The Kubmin controller, the agent, Kepler and the OpenTelemetry Collector sit beside your apps. Observability backends connect from the side. Your kubeconfig stays outside.",
    cluster: "Your cluster",
    stack: "Observability",
    parts: [
      { name: "Kubmin controller", body: "You install this with one helm command. It then installs and upgrades B, C and D." },
      { name: "Kubmin agent", body: "Installed and kept up to date for you." },
      { name: "Kepler", body: "The CNCF project that works out energy use for each container." },
      { name: "OpenTelemetry Collector", body: "Receives metrics, logs and traces from your apps." },
      { name: "Observability backends", body: "Connect your own Prometheus, Tempo, Loki and Grafana. Kubmin deploys any that are missing." },
      { name: "Your kubeconfig stays outside", body: "Kubmin never asks for it, or for your cloud credentials." },
    ],
  },
  screenshot: {
    src: "/kubmin/controller-install.webp",
    width: 3000,
    height: 2298,
    alt: "Kubmin runner page showing the single helm command that installs the Kubmin controller in your cluster",
    browserUrl: "kubmin.ksctl.com/runners/detail",
  },
  cta: { text: "Start Free", href: links.app },
  disclaimer:
    "Runners currently support Kubernetes clusters with amd64 nodes. cert-manager must be installed and healthy; the Kubmin controller installs and upgrades everything else it needs.",
};

// ---- COMPARISON TABLE ----
export const comparisonTable = {
  label: "The Fit",
  heading: "How Kubmin fits",
  headingAccent: "after deployment",
  intro:
    "Kubmin complements billing, Kubernetes cost, and observability tools with a release-level runtime view.",
  competitors: [
    "Cloud billing tools",
    "Kubernetes cost tools",
    "Metrics dashboards",
    "kubmin",
  ],
  rows: [
    {
      capability: "Primary operating view",
      values: ["Account/service spend", "Cluster/workload allocation", "Configured telemetry", "✓ Image-version runtime evidence"],
    },
    {
      capability: "Source of cost figures",
      values: ["Provider billing records", "Pricing + allocation model", "Configured data source", "✓ Runtime cost estimate"],
    },
    {
      capability: "Release-level comparison",
      values: ["Map releases to billing", "Label-driven", "Build with labels + queries", "✓ Built around image versions"],
    },
    {
      capability: "Energy evidence",
      values: ["Add energy data", "Integration-dependent", "Configure energy metrics", "✓ Kepler built in"],
    },
    {
      capability: "Carbon & energy intensity",
      values: ["Varies by tool", "Varies by tool", "Build formulas", "✓ SCI carbon · SEI energy"],
    },
    {
      capability: "Placement analysis",
      values: ["Provider options", "Varies by tool", "Build data + rules", "✓ Region/instance tradeoffs"],
    },
    {
      capability: "Idle analysis",
      values: ["Billing/resource signals", "Varies by tool", "Build queries + rules", "✓ Workload-level detection"],
    },
    {
      capability: "Remediation path",
      values: ["Provider actions", "Varies by tool", "Build automation", "✓ Ranked fix estimates"],
    },
    {
      capability: "Functional-unit normalization",
      values: ["Custom allocation", "Varies by tool", "Build queries", "✓ Annotation + application metric"],
    },
    {
      capability: "Observability approach",
      values: ["Separate integration", "Cluster-metrics integration", "Telemetry dashboard layer", "✓ Connect or deploy backends"],
    },
    {
      capability: "Setup approach",
      values: ["Connect billing scope", "Deploy/connect tooling", "Configure sources + queries", "✓ One helm command; no kubeconfig"],
    },
  ],
  footer:
    "Kubmin's edge is the combined release view: estimated workload cost by image version alongside energy, SCI, and SEI per unit of work — after the release runs.",
};

// ---- PRICING ----
export const pricing = {
  label: "Pricing",
  heading: "Start free.",
  headingAccent: "Scale when you need to.",
  subheading:
    "Fixed monthly pricing. No per-node fees. No surprise bills. All plans include the Kubmin agent, Kepler energy insights, and Guided Observability with OpenTelemetry Collector.",
  ctaHref: links.app,
  tiers: [
    {
      name: "Explore",
      price: "$0",
      period: "/month",
      features: [
        "1 runner (Kubernetes cluster)",
        "1 workload",
        "1 team member",
        "Guided Observability setup",
        "6h hourly metrics retention",
        "Basic workload overview",
        "Community support",
      ],
      cta: "Get Started Free",
      popular: false,
    },
    {
      name: "Affordable",
      price: "$20.00",
      period: "/month",
      features: [
        "5 runners (Kubernetes clusters)",
        "5 workloads",
        "10 team members",
        "72h (3d) hourly metrics retention",
        "Full workload analysis",
        "Deployment comparison",
        "Quick Wins with ranked fix estimates",
        "Bring or deploy observability backends",
        "Priority support",
      ],
      cta: "Start Affordable",
      popular: true,
    },
    {
      name: "Premium",
      price: "$50.00",
      period: "/month",
      features: [
        "20 runners (Kubernetes clusters)",
        "20 workloads",
        "50 team members",
        "168h (7d) hourly metrics retention",
        "Everything in Affordable",
        "Dedicated support",
      ],
      cta: "Start Premium",
      popular: false,
    },
  ],
  footer:
    "No hidden fees · Cancel anytime · Bring your stack or let Kubmin deploy one",
};

// ---- TRUST SIGNALS ----
export const trustSignals = {
  label: "Built on Proven Foundations",
  items: [
    {
      title: "CNCF Project",
      body: "Kepler attributes container energy from hardware counters where available and model-based estimates elsewhere",
      href: links.kepler,
    },
    {
      title: "OpenTelemetry-native",
      body: "Kubmin installs an OpenTelemetry Collector bridge for OTLP metrics, logs, and traces while keeping Prometheus, Tempo, Loki, and Grafana optional.",
      href: links.otel,
    },
    {
      title: "Green Software Foundation",
      body: "SCI-aligned carbon reporting with provisional SEI energy efficiency",
      href: links.gsf,
    },
  ],
  // § title as on dipankar-das.com/about; the Assembly is due to end 31 Dec 2026, so keep this in the past tense
  founder: {
    name: "Dipankar Das",
    text: ", founder of ksctl and Kubmin, joined the Green Software Foundation's SCI for OpenTelemetry Assembly in 2026. It set out to agree a shared way to report software carbon.",
    links: [
      { text: "About the Assembly", href: "https://greensoftware.foundation/assemblies/sci-for-open-telemetry/" },
      { text: "About Dipankar", href: "https://dipankar-das.com/about/" },
    ],
  },
};

// ---- FAQ ----
export const faq = {
  items: [
    {
      q: "What is kubmin?",
      a: "Kubmin is release intelligence for Kubernetes. After an image version runs, it shows estimated workload cost, CPU, and memory by version alongside energy, SCI, and SEI per unit of work — then ranks the next actions.",
    },
    {
      q: "How much money can kubmin save me?",
      a: `Kubmin finds savings opportunities in idle workloads, overprovisioning, and instance or region choices. Each finding includes an estimated monthly impact and the specific change that would realize it.

These are workload cost estimates, not invoice data or guaranteed savings. Your bill changes only when a recommendation lets you reduce or change paid infrastructure.`,
      link: {
        text: "Read more",
        href: links.blog,
      },
    },
    {
      q: "What are the alternatives to kubmin?",
      a: `AWS Cost Explorer explains AWS billing. Kubernetes cost tools allocate cluster spend. Prometheus and Grafana collect and visualize telemetry.

Kubmin connects those views around the release: image-version comparisons, Kepler energy, estimated workload cost, SCI, SEI, functional units, and ranked fixes after the workload runs.`,
    },
    {
      q: "Do I need to change my deployment workflow?",
      a: "No. Kubmin is not a pre-deploy gate today. Label and annotate the workloads you want to track, then let the release run while Kubmin collects its runtime evidence. Keep your observability stack or let Kubmin deploy the missing pieces.",
    },
    {
      q: "Where do Kubmin's numbers come from?",
      a: "Grid carbon intensity comes from the Green Software Foundation dataset, with Electricity Maps LCA as a labelled fallback. Renewable share comes from Ember at country level, PUE from the cloud provider, and embodied emissions from Green Software Foundation / Cloud Carbon Footprint coefficients. Container energy comes from Kepler, and workload cost is Kubmin's runtime estimate. The Explore page shows the source, method, and dataset year beside each value.",
      link: {
        text: "See it in Explore",
        href: "#explore",
      },
    },
    {
      q: "How accurate are the energy measurements?",
      a: "Kepler uses hardware counters where available and models trained on hardware measurements elsewhere. Cloud readings are often estimates. Compare like-for-like workloads and infrastructure with the same sampling window and model; do not treat modeled energy as a meter reading.",
    },
    {
      q: "What can Kubmin use as a runner?",
      a: "A runner is where Kubmin collects runtime evidence. Kubmin currently supports Kubernetes clusters as runners: EKS, AKS, GKE Standard, k3s, and kubeadm, with amd64 nodes. You add one by running a single helm command that installs the Kubmin controller; Kubmin never asks for your kubeconfig or cloud credentials. GKE Autopilot is not supported today.",
    },
    {
      q: "What does the Kubmin controller install?",
      a: "You install cert-manager and keep it healthy; Kubmin never touches it. The controller you install with helm then installs and upgrades everything else Kubmin needs: the Kubmin agent, Kepler, and the OpenTelemetry Collector. If you do not provide Prometheus, Tempo, Loki, or Grafana endpoints, it also deploys the missing observability backends.",
    },
  ],
};

// ---- FINAL CTA ----
export const finalCta = {
  headlinePrefix: "Every release leaves a",
  headlineAccent: "runtime footprint.",
  subtitle: "Add a cluster as a runner. Run a release. See which image version raised estimated workload cost, energy, or waste.",
  journeyNote: "Join us on this journey — the future of software is measured.",
  primaryAction: { text: "Get Started", href: links.app },
  secondaryAction: { text: "Join Discord", href: links.discord },
  footerNote: "kubmin.ksctl.com · runtime evidence by image version · after it runs",
};
