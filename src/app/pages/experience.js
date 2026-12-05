const ROLES = [
  {
    period: "Jan 2026 — Now",
    title: "System Software Engineer, Capstone",
    org: "Intel",
    points: [
      "Improving the performance of Intel QAT hardware-accelerated cryptography for Java applications",
      "Benchmarking hardware offload against software crypto and tuning the JNI layer for multithreaded workloads",
    ],
  },
  {
    period: "Aug 2025 — Now",
    title: "Head Teaching Assistant",
    org: "Lehigh University",
    points: [
      "Hold office hours for a full-stack software engineering course, helping students debug apps and design databases and APIs",
      "Lead the grading team and help develop rubrics and course materials",
    ],
  },
  {
    period: "May 2026 — Aug 2026",
    title: "Software Engineer Intern",
    org: "TheZealot",
    points: [
      "Built an AI agent that turns interview transcripts into branded social media carousels for clients",
      "Made the slide rendering pipeline more reliable and sped up image editing",
    ],
  },
  {
    period: "Apr 2025 — Jan 2026",
    title: "Vice President",
    org: "Lehigh ACM Club",
    points: [
      "Organized workshops on AI, security, and web development",
      "Partnered with faculty and student groups to plan events",
    ],
  },
  {
    period: "Aug 2024 — Jan 2026",
    title: "Vice President",
    org: "Lehigh Cybersecurity Club",
    points: [
      "Ran a hackathon and organized guest speaker events",
      "Grew membership through workshops with other organizations",
    ],
  },
  {
    period: "Aug 2025 — Dec 2025",
    title: "DevOps Engineer Intern",
    org: "BVA Bear's IT Solutions",
    points: [
      "Automated the hiring process with Microsoft Graph API and Power Automate",
      "Built an internal HR web app with Power BI analytics",
    ],
  },
  {
    period: "Aug 2024 — Sep 2025",
    title: "Computer Vision Researcher",
    org: "Lehigh Bina Lab",
    points: [
      "Evaluated video segmentation models for detecting hurricane damage in drone footage",
      "Annotated training data and co-authored a research poster",
    ],
  },
];

const Experience = () => (
  <div className="timeline">
    {ROLES.map((role, i) => (
      <div className="exp-item" key={i}>
        <div className="exp-period">{role.period}</div>
        <div>
          <h3 className="exp-role">{role.title}</h3>
          <p className="exp-org">{role.org}</p>
          <ul className="exp-points">
            {role.points.map((p, j) => (
              <li key={j}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    ))}
  </div>
);

export default Experience;
