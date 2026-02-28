export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Adefemi Sanyaolu",
    jobTitle: "Cloud, Data & Fullstack Engineer",
    description:
      "Cloud, Data & Fullstack Engineer. Next.js, React, AWS Lambda, API Gateway, DynamoDB. Builds scalable data platforms with Terraform, Airflow, Redshift. Leads mentorship initiative M4ACE.",
    knowsAbout: [
      "Next.js",
      "React",
      "AWS",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "Terraform",
      "Apache Airflow",
      "Amazon Redshift",
      "Docker",
      "CI/CD",
      "Infrastructure as Code",
      "Data Engineering",
      "DBT",
      "System Design",
      "Dimensional Modeling",
    ],
    hasCredential: [],
    affiliation: {
      "@type": "Organization",
      name: "M4ACE",
      description: "Mentorship for Acceleration - supporting career transitions into tech through structured learning and mentorship.",
    },
    url: "https://adefemisanyaolu.com",
    sameAs: ["https://www.linkedin.com/in/sanyaoluadefemi/"],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
