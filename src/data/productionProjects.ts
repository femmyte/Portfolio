import type { Project } from "./projects";

export const productionProjects: Project[] = [
  {
    id: "noughttrapper",
    title: "NoughtTrapper",
    tagline: "Organizational security awareness and training platform",
    category: "platform",
    problem:
      "Organizations struggle to build a security-conscious culture. One-off training and compliance checklists do not create lasting behavior change or reinforce secure practices across teams.",
    solution:
      "Designed and built a security awareness and training platform that helps organizations reinforce security culture through structured learning, assessments, and continuous awareness. The system emphasizes architecture thinking and security-first design so training is actionable, not theoretical.",
    architecture:
      "Structured around learning tracks, progress tracking, and role-aware content. Secure, scalable architecture with clear separation of concerns. Backend built on AWS: Lambda, API Gateway, DynamoDB, and related services for a serverless, scalable footprint.",
    stack: ["Next.js", "React", "AWS Lambda", "API Gateway", "DynamoDB", "AWS"],
    impact:
      "Enables organizations to run ongoing security awareness programs, track completion and comprehension, and reinforce a culture-driven approach to security. Positions security as a shared responsibility with clear metrics.",
    features: [
      "Structured security training tracks",
      "Organizational rollout and team management",
      "Assessments and progress monitoring",
      "Culture-driven security reinforcement",
      "Enterprise-ready access controls",
    ],
    githubUrl: "https://github.com/femmyte/noughttrapper",
    link: "#",
  },
  {
    id: "m4ace-lms",
    title: "M4ACE LMS",
    tagline: "Learning Management System for Mentorship for Acceleration",
    category: "platform",
    problem:
      "M4ACE needed a dedicated platform to deliver structured learning paths, manage mentee progress, and scale mentorship without losing quality. Off-the-shelf LMS tools did not fit the program's role-based workflows and learning track model.",
    solution:
      "Built a custom Learning Management System tailored to M4ACE's mentorship model: role-based access (mentors, mentees, admins), learning track management, progress monitoring, and content delivery. Designed as educational infrastructure that enables the community to scale.",
    architecture:
      "Multi-role access control, learning track and module structure, progress tracking, and assignment workflows. Backend on AWS (Lambda, API Gateway, DynamoDB) with a focus on reliability and clear systems design so the platform can grow with the program.",
    stack: ["React", "AWS Lambda", "API Gateway", "DynamoDB", "AWS", "Role-based access"],
    impact:
      "M4ACE can run structured 6-month programs at scale, track mentee progress, and give mentors visibility into learning outcomes. The platform is the backbone of community enablement and systems-driven education.",
    features: [
      "Role-based access (mentors, mentees, admins)",
      "Learning track and module management",
      "Progress monitoring and assignments",
      "Structured curriculum delivery",
      "Community-scale educational infrastructure",
    ],
    githubUrl: "https://github.com/femmyte/m4ace-lms",
    link: "#",
  },
  {
    id: "premium-ehr",
    title: "Premium EHR (SaaS)",
    tagline: "Enterprise SaaS Electronic Health Record for mental health facilities",
    category: "platform",
    problem:
      "Mental health residential facilities in the United States need secure, compliant, and scalable software to manage patient records, care plans, and operations. Many solutions are legacy, siloed, or not built for multi-tenant SaaS at scale.",
    solution:
      "Built a multi-tenant SaaS Electronic Health Record platform for mental health residential facilities. Privacy-focused, compliance-aware architecture with cloud-based backend, secure data isolation per tenant, and production-grade reliability.",
    architecture:
      "Multi-tenant SaaS with tenant isolation, secure authentication, and audit trails. Backend on AWS (Lambda, API Gateway, DynamoDB, and managed services). Designed for scalability, security, and compliance considerations required in healthcare. Enterprise-grade deployment and operations.",
    stack: ["Next.js", "React", "AWS Lambda", "API Gateway", "DynamoDB", "AWS", "Multi-tenant SaaS", "HIPAA-aware"],
    impact:
      "Enables facilities to manage records and care workflows in a single, secure platform. Reduces reliance on legacy or fragmented tools. Demonstrates production-level engineering for real-world healthcare and SaaS at scale.",
    features: [
      "Multi-tenant SaaS with data isolation",
      "Secure, privacy-focused architecture",
      "Cloud-based backend (AWS)",
      "Compliance-aware design",
      "Scalable, enterprise-grade system",
    ],
    githubUrl: "https://github.com/femmyte/premium-ehr",
    link: "#",
  },
  {
    id: "multicloud-infra",
    title: "Multi-Cloud Terraform Infrastructure",
    tagline: "Production-ready multi-cloud IaC for AWS, Azure, and GCP",
    category: "platform",
    problem:
      "Teams need consistent, repeatable infrastructure across multiple cloud providers without duplicating patterns or maintaining separate, divergent codebases for each cloud.",
    solution:
      "Built a production-ready multi-cloud Terraform repository supporting AWS, Azure, and GCP with a standardized 3-tier architecture. Uses modular design so network, security, compute, and database layers are reusable and consistent across providers.",
    architecture:
      "Consistent 3-tier layout per cloud: Tier 1 (network — VPC/VNet, subnets, security groups), Tier 2 (compute — EC2/VM/Compute Engine), Tier 3 (database — RDS/Azure SQL/Cloud SQL). Each provider has its own modules with remote state, variables, and documentation. Includes Kubernetes deployment support.",
    stack: ["Terraform", "HCL", "AWS", "Azure", "GCP", "Kubernetes", "Shell"],
    impact:
      "Reusability and maintainability across environments; standardized patterns reduce drift and onboarding time. Enables multi-cloud or cloud-agnostic deployments with a single, documented approach.",
    features: [
      "Modular network, security, compute, and database layers",
      "Consistent 3-tier architecture across AWS, Azure, GCP",
      "Remote state and state locking",
      "Segmentated tiers with least-privilege security",
      "Documentation and module customization via variables",
    ],
    githubUrl: "https://github.com/femmyte/multicloud-infra",
    link: "#",
  },
];
