import type React from "react";
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";
import { Analytics } from "@vercel/analytics/next";

const inter = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Ola Israel - Portfolio",
    template: "%s | Ola Israel",
  },
  description:
    "Software Engineer, SEO Content Writer & Digital Marketing Assistant Portfolio of Ola Israel Ikuenogbon — building scalable web applications, crafting SEO-optimized content, and driving digital growth through strategic email marketing.",
  keywords: [
    // 👨‍💻 SOFTWARE ENGINEERING
    "Software Engineer",
    "Full Stack Developer",
    "React.js",
    "Node.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "MongoDB",
    "Express.js",
    "REST APIs",
    "Docker",
    "GitHub",
    "Web Development",
    "Full-Stack Development",
    "Frontend Development",
    "Backend Development",
    "API Development",
    "E-Commerce Development",

    // 📝 CONTENT WRITING & SEO
    "SEO Content Writer",
    "Content Writer",
    "Copywriting",
    "SEO Optimization",
    "Content Strategy",
    "Blog Writing",
    "Technical Writing",
    "SEO Best Practices",
    "SEMrush",
    "Google Analytics",
    "Google Search Console",
    "Keyword Research",
    "WordPress",
    "Yoast SEO",

    // 📧 DIGITAL MARKETING & EMAIL
    "Digital Marketing Assistant",
    "Email Marketing",
    "Klaviyo",
    "Mailchimp",
    "Email Automation",
    "Welcome Sequences",
    "Abandoned Cart Campaigns",
    "Audience Segmentation",
    "Automated Email Journeys",
    "Marketing Automation",
    "Campaign Management",
    "Client Reporting",

    // 🤖 AI TOOLS
    "ChatGPT",
    "Claude AI",
    "DeepSeek",
    "Gemini",
    "Meta AI",
    "Grok",
    "AI-Powered Content",
    "AI Research",
    "AI Content Strategy",

    // 👤 PERSONAL
    "Ola Israel Ikuenogbon",
    "Portfolio",
    "Remote Work",
  ],
  authors: [{ name: "Ola Israel", url: "https://github.com/OlaIsraelI" }],
  creator: "Ola Israel",
  metadataBase: new URL("https://minimal-portfolio-ps.vercel.app"),
  openGraph: {
    type: "website",
    url: "https://minimal-portfolio-ps.vercel.app",
    title: "Ola Israel - Portfolio",
    description:
      "Explore the portfolio of Ola Israel, a full stack developer focused on performance, scalability, and clean UI/UX.",
    siteName: "Ola Israel Portfolio",
    images: [
      {
        url: "/og_bannerr.jpeg",
        width: 1200,
        height: 630,
        alt: "Ola Israel Portfolio",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ola Israel - Portfolio",
    description:
      "Software Engineer | SEO Content Writer & Digital Marketing Assistant",
    creator: "@psparwez",
    images: ["/og_bannerr.jpeg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          name="google-site-verification"
          content="ydHSzattedGcB-5-HAZYQTflySCqIgWSVqZD8wgedEo"
        />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
          <Toaster richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
