// ============================================================
// ABOUT PAGE — All content data
// ============================================================

export const meta = {
  title: "About ksctl",
  description: "ksctl builds tools that show what software costs to run in money, energy and carbon. Meet the people behind it.",
};

export const hero = {
  headline: "Software has a footprint.",
  emphasis: "We make it visible.",
  subheadline: "ksctl builds tools for fast, efficient and sustainable computing, so teams can see what their workloads use and decide what to change.",
};

export const story = {
  heading: "How we got here",
  timeline: [
    {
      year: "2023",
      title: "One command, any cloud",
      description: "ksctl started as an open source tool for creating Kubernetes clusters without being tied to one cloud provider.",
    },
    {
      year: "2024",
      title: "Carbon enters the picture",
      description: "We added carbon-aware region selection, so where a cluster runs became a choice about emissions as well as price.",
    },
    {
      year: "2025",
      title: "From clusters to workloads",
      description: "Choosing a cleaner region was only the start. We began building Kubmin to measure what each workload uses while it runs.",
    },
    {
      year: "2026",
      title: "Kubmin becomes our focus",
      description: "It compares cost, energy and carbon for every release. Our original CLI, kli, is archived and its source is still available.",
    },
  ],
};

export const missionVision = [
  {
    title: "Our mission",
    statement: "Help every team cut cost",
    emphasis: "and carbon.",
    description: "Efficient, sustainable infrastructure should be within reach of any organisation, whatever its size or technical expertise.",
  },
  {
    title: "Our vision",
    statement: "Efficiency from the start,",
    emphasis: "not as an afterthought.",
    description: "Developers focus on building great applications, while their infrastructure takes care of cost and environmental impact.",
  },
];

export const teamMembers = {
  heading: "The people behind ksctl",
  members: [
    {
      name: "Dipankar Das",
      role: "Founder, ksctl and Kubmin",
      avatar: "https://avatars.githubusercontent.com/u/65275144",
      bio: "Platform engineer building tools that make workloads cheaper to run and lighter on energy. Joined the Green Software Foundation's SCI for OpenTelemetry Assembly in 2026.",
      github: "https://github.com/dipankardas011",
      links: [
        { text: "Website", href: "https://dipankar-das.com/about/" },
        { text: "LinkedIn", href: "https://linkedin.com/in/dipankar-das-1324b6206" },
        { text: "X", href: "https://x.com/DipankarDas011" },
      ],
    },
    {
      name: "Saiyam Pathak",
      role: "Advisor",
      avatar: "https://avatars.githubusercontent.com/u/8190114",
      bio: "Works on multi-cloud deployments, Kubernetes operations and sustainable infrastructure design.",
      github: "https://github.com/SaiyamPathak",
      links: [],
    },
  ],
};

export const community = {
  heading: "Build it with us",
  body: "Ask a question, share what you are measuring or contribute to one of our projects.",
  links: [
    { text: "Join Discord", href: "https://discord.ksctl.com" },
    { text: "See our GitHub", href: "https://github.com/ksctl" },
  ],
};
