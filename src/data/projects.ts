export type ProjectCategory = "cloud" | "data" | "devops" | "platform";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  problem: string;
  solution: string;
  stack: string[];
  architecture: string;
  impact: string;
  link?: string;
  /** Optional key features for production / product projects */
  features?: string[];
  /** GitHub repository URL */
  githubUrl?: string;
}

const travelPlatform = {
  id: "travel-data-platform",
  title: "Travel Agency Data Platform",
  tagline: "End-to-end analytics pipeline for travel booking and operations",
  category: "data" as const,
  problem: "A travel agency needed a single source of truth for bookings, revenue, and customer behavior. Data lived in silos with no unified analytics or dimensional model.",
  solution: "Designed and built a cloud-native data platform: raw data in S3, orchestrated with Apache Airflow, transformed with DBT, and loaded into Redshift. Terraform managed all infrastructure.",
  stack: ["AWS S3", "Apache Airflow", "DBT", "Amazon Redshift", "Terraform", "Python"],
  architecture: "Data flows from sources into S3 raw zone. Airflow triggers ingestion and DBT runs; DBT builds staging, intermediate, and star-schema marts in Redshift. All resources versioned and deployed via Terraform.",
  impact: "Unified reporting for revenue, occupancy, and customer segments. Reduced time-to-insight from weeks to hours. Platform scales with data growth.",
  link: "#",
};

const ecsFargate = {
  id: "ecs-fargate-terraform",
  title: "ECS + Fargate Deployment with Terraform",
  tagline: "Serverless container orchestration with full IaC",
  category: "cloud" as const,
  problem: "Teams needed a repeatable, secure way to run containerized workloads without managing servers. Manual ECS setup led to drift and inconsistent environments.",
  solution: "Implemented a Terraform module for ECS Fargate: VPC, ECS cluster, task definitions, services, ALB, and auto-scaling. CI/CD applies Terraform for consistent deployments.",
  stack: ["AWS ECS", "Fargate", "Terraform", "Docker", "ALB", "AWS VPC"],
  architecture: "Terraform defines networking, ECS cluster with Fargate, task definitions with secrets from SSM/Secrets Manager, ALB, and scaling policies.",
  impact: "Consistent, auditable infrastructure. Faster onboarding of new services. Published a technical article on the approach.",
  link: "#",
};

const fullstackBlog = {
  id: "fullstack-blog",
  title: "Full-Stack Blog Platform",
  tagline: "React frontend, serverless AWS backend",
  category: "devops" as const,
  problem: "Need for a performant, maintainable blog with clear separation between frontend and backend and a scalable, cost-effective data layer.",
  solution: "Built a full-stack application: React frontend with a serverless AWS backend — Lambda for business logic, API Gateway for REST APIs, DynamoDB for storage. Deployment pipeline for staging and production.",
  stack: ["React", "AWS Lambda", "API Gateway", "DynamoDB", "AWS", "REST API"],
  architecture: "React consumes REST API via API Gateway. Lambda functions handle auth and CRUD for posts and comments. DynamoDB stores data. All backend resources on AWS with IaC where applicable.",
  impact: "Demonstrates full-stack and cloud skills: serverless API design, NoSQL data modeling, and AWS-native architecture. Portfolio piece and base for future content.",
  link: "#",
};

export const projects: Project[] = [travelPlatform, ecsFargate, fullstackBlog];
