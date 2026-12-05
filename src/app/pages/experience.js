const ROLES = [
  {
    period: "May 2026 — Aug 2026",
    title: "Software Engineer Intern",
    org: "TheZealot",
    points: [
      "Built a LangGraph agent that turns interview transcripts into branded social carousels via multimodal review, cutting production from 2–5 hours to 3–4 minutes; shipped to clients such as Marquette University Athletics",
      "Made unattended slide rendering more reliable with text-overflow and mid-word-wrap checks, per-slide failure isolation, and bounded Cloud Tasks retries; fixed duplicate job dispatch",
      "Made cover-image edits immediate by compositing cached headline overlays during the request instead of queuing re-render jobs",
    ],
  },
  {
    period: "Jan 2026 — Now",
    title: "System Software Engineer, Capstone",
    org: "Intel",
    points: [
      "Replaced a thread-local QAT instance-selection bug that pinned every thread to one instance with an atomic round-robin counter, raising RSA-2048 throughput from 19.9K to 158K ops/s at 64 threads",
      "Benchmarked QAT vs. software (SunJCE) with JMH: RSA private-key operations ran ~2.4x faster on QAT, while SHA-256/AES were faster in software at TLS-sized payloads due to per-call offload costs",
      "Added a size-matched session-memory cache in the JNI layer to cut pinned-memory contention in AES re-keying, raising 16-thread CBC re-key throughput from 250K to 605K ops/s",
    ],
  },
  {
    period: "Aug 2025 — Now",
    title: "Head Teaching Assistant",
    org: "Lehigh University",
    points: [
      "Hold weekly office hours for 50+ students in full-stack software engineering, helping debug apps and advising on database design, REST APIs, and deployment; also grade for two additional courses",
      "Lead four graders returning ~50 submissions weekly across 12 teams; develop rubrics and contribute to curriculum improvements",
    ],
  },
  {
    period: "Aug 2025 — Dec 2025",
    title: "DevOps Engineer Intern",
    org: "BVA Bear's IT Solutions",
    points: [
      "Automated hiring with Microsoft Graph API and Power Automate, cutting time-to-hire from 2–3 weeks to 3–7 days",
      "Built an internal HR web UI with Power BI analytics, centralizing tracking for 50+ applicants monthly",
    ],
  },
  {
    period: "Aug 2024 — Jan 2026",
    title: "Vice President",
    org: "Lehigh Cybersecurity Club",
    points: [
      "Ran a 75+ participant hackathon and organized guest speaker events",
      "Grew membership ~50% through cross-organization workshops",
    ],
  },
  {
    period: "Apr 2025 — Jan 2026",
    title: "Vice President",
    org: "Lehigh ACM Club",
    points: [
      "Organized 5+ workshops on AI, security, and web development during a tenure with 25% membership growth",
      "Partnered with faculty and student groups to design events",
    ],
  },
  {
    period: "Aug 2024 — Sep 2025",
    title: "Computer Vision Researcher",
    org: "Lehigh Bina Lab",
    points: [
      "Evaluated TMaNNet video segmentation on the HurricaneVidNet UAV damage benchmark and annotated 100K+ damage instances in V7Darwin",
      "Co-authored the NSF/NOAA-affiliated CERCat 2024 poster",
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
