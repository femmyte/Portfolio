/**
 * Work experience — align dates and bullets with your CV as needed.
 * CV: https://docs.google.com/document/d/15NiiuDwL8KiD1yCfY_h9KTskgVbzdxCMTHoVwdPxOxg/edit
 */

export interface WorkExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary?: string;
  highlights: string[];
}

export const workExperience: WorkExperienceEntry[] = [
  {
    id: "cecure-intelligence",
    role: "Cloud, Data & Fullstack Engineer",
    company: "Cecure Intelligence Limited",
    location: "Plateau, Nigeria",
    period: "Present",
    summary:
      "Building production-grade cloud, data, and SaaS systems for organizations — serverless AWS backends, data platforms, and fullstack products.",
    highlights: [
      "Design and ship systems on AWS (Lambda, API Gateway, DynamoDB, S3, ECS/Fargate) with Infrastructure as Code (Terraform).",
      "Own end-to-end delivery: architecture, implementation, deployment, and operational reliability.",
      "Collaborate with stakeholders to turn requirements into scalable, secure solutions.",
      "Co-lead mentorship initiative (M4ACE): structured learning tracks and community programs.",
    ],
  },
];
