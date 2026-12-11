const ROLES = [
  {
    period: "Aug 2025 — Now",
    title: "Head Teaching Assistant",
    org: "Lehigh University",
    points: [
      "Hold weekly office hours for 50+ students in a full-stack software engineering course, debugging apps and advising on databases, REST APIs, and deployment",
      "Lead four graders across 12 teams and write the rubrics, cutting weekly grading time by 2–4 hours",
    ],
  },
  {
    period: "Jan 2026 — Dec 2026",
    title: "System Software Engineer, Capstone",
    org: "Intel",
    points: [
      "Contributed to QatJCE, which offloads TLS cryptography to Intel QAT hardware, raising a Java server's new connections per second 4.5x with no app changes",
      "Fixed a bug that sent every thread to one of eight QAT devices, raising RSA-2048 decryption from 19.9K to 158K ops/s",
      "Fixed failing TLS 1.0–1.2 connections caused by block cipher encryption returning no output, with tests against SunJCE",
    ],
  },
  {
    period: "May 2026 — Aug 2026",
    title: "Software Engineer Intern",
    org: "TheZealot",
    points: [
      "Built a LangGraph agent that turns interview transcripts into branded social carousels, cutting production from hours to minutes",
      "Hardened unattended slide generation and made cover-image edits instant",
    ],
  },
  {
    period: "Apr 2025 — Jan 2026",
    title: "Vice President",
    org: "Lehigh ACM Club",
    points: [
      "Organized 5+ technical workshops while membership grew 25%",
      "Co-hosted an intercollegiate hackathon for 75+ participants with the Lehigh Cybersecurity Club",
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
    title: "DevOps Engineering Intern",
    org: "BVA Bear's IT Solutions",
    points: [
      "Automated applicant intake with Microsoft Graph API and Power Automate, cutting time-to-hire from weeks to days",
      "Built a Power BI dashboard and web interface for selecting candidates",
    ],
  },
  {
    period: "Aug 2024 — Sep 2025",
    title: "Computer Vision Researcher",
    org: "Lehigh Bina Lab",
    points: [
      "Evaluated video segmentation models for assessing hurricane damage in drone footage",
      "Annotated data for a 100K+ instance dataset and co-authored the CERCat 2024 poster",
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
