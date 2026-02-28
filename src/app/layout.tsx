import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Header from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Adefemi Sanyaolu | Cloud, Data & Fullstack Engineer",
  description:
    "Cloud, Data & Fullstack Engineer. Next.js, React, AWS Lambda, API Gateway, DynamoDB. Scalable data platforms with Terraform, Airflow, Redshift. Infrastructure as Code and mentorship.",
  keywords: [
    "Cloud Engineer",
    "Data Engineer",
    "Fullstack Engineer",
    "Next.js",
    "React",
    "AWS",
    "Lambda",
    "API Gateway",
    "DynamoDB",
    "Terraform",
    "Airflow",
    "Redshift",
    "Infrastructure as Code",
    "M4ACE",
  ],
  authors: [{ name: "Adefemi Sanyaolu" }],
  openGraph: {
    title: "Adefemi Sanyaolu | Cloud, Data & Fullstack Engineer",
    description: "Cloud, Data & Fullstack Engineer. Next.js, React, AWS Lambda, API Gateway, DynamoDB. Building data platforms and mentoring the next generation.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adefemi Sanyaolu | Cloud, Data & Fullstack Engineer",
    description: "Cloud, Data & Fullstack Engineer. Next.js, React, AWS Lambda, DynamoDB.",
  },
  robots: "index, follow",
  icons: {
    icon: "/sanyaolu-adefemi.jpg",
    apple: "/sanyaolu-adefemi.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${jetbrainsMono.variable} font-sans`}>
        <ThemeProvider>
          <JsonLd />
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <Header />
          <main id="main-content">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
