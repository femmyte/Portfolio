export interface SkillGroup {
  title: string;
  items: { name: string; description: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Cloud",
    items: [
      { name: "AWS", description: "EC2, ECS/Fargate, S3, Redshift, Lambda, IAM, VPC. Production workloads and cost-aware design." },
      { name: "Multi-account and networking", description: "VPC design, subnets, security groups, cross-account patterns." },
    ],
  },
  {
    title: "Infrastructure as Code",
    items: [
      { name: "Terraform", description: "Modules, state, workspaces. Full stack from networking to application services." },
      { name: "CloudFormation", description: "Templates and nested stacks where Terraform is not in use." },
    ],
  },
  {
    title: "Data Engineering",
    items: [
      { name: "Apache Airflow", description: "DAG design, sensors, operators. Reliable orchestration for batch and incremental pipelines." },
      { name: "DBT", description: "Staging, intermediate, and mart layers. Testing and documentation." },
      { name: "Redshift and dimensional modeling", description: "Star and snowflake schemas, distribution keys, query performance." },
      { name: "Python & SQL", description: "Scripts, APIs, data tooling. Complex queries, CTEs, window functions." },
    ],
  },
  {
    title: "Fullstack & Backend",
    items: [
      { name: "Next.js & React", description: "App Router, server components, responsive UIs. Frontend that scales." },
      { name: "AWS serverless & APIs", description: "Lambda, API Gateway, DynamoDB, S3. Serverless backends and event-driven architecture." },
    ],
  },
  {
    title: "DevOps",
    items: [
      { name: "Docker", description: "Multi-stage builds, minimal images, runtime best practices." },
      { name: "CI/CD", description: "GitHub Actions, GitLab CI, AWS CodePipeline. Build, test, deploy automation." },
    ],
  },
];
