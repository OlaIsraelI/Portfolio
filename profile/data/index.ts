import {
  Code,
  Database,
  Globe,
  Smartphone,
  Server,
  Palette,
  Pen,
  Mail,
  Search,
  BarChart,
  FileText,
  Layout,
  Users,
  TrendingUp,
  Layers,
  ShoppingCart,
  Zap,
} from "lucide-react";

export const skills = [
  // 📝 CONTENT WRITING & COPYWRITING
  { name: "SEO Content Writing", icon: Pen, level: 95 },
  { name: "Copywriting", icon: FileText, level: 90 },
  { name: "Blog Article Writing", icon: Pen, level: 95 },
  { name: "Technical Writing", icon: FileText, level: 85 },
  { name: "Proofreading & Editing", icon: Pen, level: 90 },

  // 📧 DIGITAL MARKETING & EMAIL
  { name: "Email Marketing", icon: Mail, level: 90 },
  { name: "Klaviyo", icon: Mail, level: 85 },
  { name: "Mailchimp", icon: Mail, level: 80 },
  { name: "Automated Email Journeys", icon: Layers, level: 85 },
  { name: "Welcome Sequences", icon: Users, level: 85 },
  { name: "Abandoned Cart Campaigns", icon: ShoppingCart, level: 80 },
  { name: "Audience Segmentation", icon: Users, level: 80 },

  // 🔍 SEO & ANALYTICS
  { name: "SEO Best Practices", icon: Search, level: 90 },
  { name: "SEMrush", icon: Search, level: 85 },
  { name: "Google Analytics (GA4)", icon: BarChart, level: 80 },
  { name: "Google Search Console", icon: Search, level: 80 },
  { name: "Keyword Research", icon: TrendingUp, level: 85 },
  { name: "Content Strategy", icon: Layers, level: 85 },

  // 💻 SOFTWARE ENGINEERING
  { name: "WordPress", icon: Globe, level: 85 },
  { name: "Next.js", icon: Code, level: 85 },
  { name: "React.js", icon: Code, level: 85 },
  { name: "Node.js", icon: Server, level: 80 },
  { name: "Express.js", icon: Server, level: 80 },
  { name: "TypeScript", icon: Code, level: 80 },
  { name: "JavaScript (ES6+)", icon: Code, level: 90 },
  { name: "Docker", icon: Server, level: 70 },
  { name: "MongoDB", icon: Database, level: 75 },
  { name: "PostgreSQL", icon: Database, level: 75 },
  { name: "Prisma", icon: Database, level: 70 },
  { name: "Tailwind CSS", icon: Palette, level: 85 },
  { name: "REST APIs", icon: Globe, level: 80 },
  { name: "Git & GitHub", icon: Code, level: 85 },
  { name: "Responsive Design", icon: Layout, level: 85 },

  // 🤖 AI TOOLS
  { name: "ChatGPT", icon: Zap, level: 90 },
  { name: "Claude AI", icon: Zap, level: 85 },
  { name: "DeepSeek", icon: Zap, level: 80 },
  { name: "Gemini", icon: Zap, level: 80 },
  { name: "Meta AI", icon: Zap, level: 75 },
  { name: "Grok", icon: Zap, level: 75 },
];

export const projects = [
  {
    title: "B2B SaaS Content Strategy & Email Campaign",
    description:
      "Developed a comprehensive content strategy for a B2B SaaS product, including 15 SEO-optimized blog articles and a 4-email automated welcome sequence. Wrote all copy including subject lines, preview text, and CTAs.",
    tech: [
      "WordPress",
      "Mailchimp",
      "ChatGPT",
      "Claude AI",
      "Google Analytics",
      "SEMrush",
    ],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution built with Next.js, TypeScript, and Stripe integration. Features include user authentication, product management, and real-time inventory tracking.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "Automated Email Journeys for E-Commerce Brand",
    description:
      "Designed and built a 5-email automated journey including welcome sequences, abandoned cart emails, follow-up campaigns, and customer retention flows. Managed audience segmentation for targeted messaging.",
    tech: ["Klaviyo", "Mailchimp", "ChatGPT", "Gemini", "Canva"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB", "Express"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "Technical Blog & Developer Documentation Portal",
    description:
      "Created and managed a technical blog targeting developer audiences, writing 20+ SEO-optimized tutorials and API documentation. Built the documentation portal using Next.js for optimal performance and SEO.",
    tech: [
      "WordPress",
      "Next.js",
      "ChatGPT",
      "DeepSeek",
      "Google Search Console",
      "SEMrush",
    ],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "AI Chat Assistant",
    description:
      "An intelligent chat assistant powered by OpenAI's GPT API with custom training data and context-aware responses.",
    tech: ["Python", "FastAPI", "OpenAI API", "React", "WebSocket"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "AI-Powered SEO Content Strategy",
    description:
      "Leveraged Claude AI and ChatGPT for comprehensive SEO research, topic ideation, and content outlining. Reduced content preparation time by 25% while maintaining high-quality human-written output.",
    tech: ["Claude AI", "ChatGPT", "DeepSeek", "SEMrush", "Google Analytics"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "Data Visualization Dashboard",
    description:
      "Interactive dashboard for data visualization with real-time charts, filtering capabilities, and export functionality.",
    tech: ["D3.js", "React", "Node.js", "PostgreSQL", "Chart.js"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "WordPress Content Management & Publication",
    description:
      "Managed end-to-end content publication on WordPress, including uploading, formatting, proofreading, and optimizing articles for readability and SEO best practices. Ensured error-free, brand-consistent publishing.",
    tech: [
      "WordPress",
      "Yoast SEO",
      "Google Analytics",
      "Google Search Console",
    ],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "Portfolio Website",
    description:
      "My personal portfolio showcasing my projects, skills, and experience. Built with Next.js and Tailwind CSS for a responsive design.",
    tech: ["Next.js", "Tailwind CSS", "React", "TypeScript"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "High-Converting Email Marketing Campaign",
    description:
      "Crafted high-converting email copy for product launches and newsletter campaigns, achieving an average open rate of 26% and click-through rate of 8%, exceeding industry benchmarks.",
    tech: ["Klaviyo", "Mailchimp", "ChatGPT", "Gemini", "Canva"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "Blog Platform",
    description:
      "A full-featured blogging platform with user authentication, markdown support, and social sharing capabilities.",
    tech: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "Full-Stack Web Application with Docker Deployment",
    description:
      "Developed a full-stack web application with a responsive React.js frontend, Node.js and Express.js RESTful API backend, and MongoDB database. Containerized using Docker for consistent development and deployment environments. Reduced deployment time by 40%.",
    tech: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Docker",
      "Git",
    ],
    github: "https://github.com/OlaIsraelI",
    live: "https://olaisraelportfolio.vercel.app",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "SEO-Optimized Portfolio Website (Next.js)",
    description:
      "Built a modern, responsive portfolio website using Next.js, TypeScript, and Tailwind CSS. Implemented SEO best practices including metadata optimization, sitemap generation, and performance optimization. Integrated Google Analytics for traffic tracking.",
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "React.js",
      "Google Analytics",
      "Vercel",
    ],
    github: "https://github.com/OlaIsraelI/portfolio",
    live: "https://olaisraelportfolio.vercel.app",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "RESTful API with Authentication & Security",
    description:
      "Built a secure RESTful API using Node.js, Express.js, and MongoDB. Implemented JWT-based authentication, OAuth 2.0 (Google Login), and session management. Included environment variable security and rate limiting for production readiness.",
    tech: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "OAuth 2.0",
      "Mongoose",
      "Postman",
    ],
    github: "https://github.com/OlaIsraelI",
    live: "https://github.com/OlaIsraelI",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "Technical Blog Platform with CMS Integration",
    description:
      "Developed a full-featured blog platform with markdown support, tag management, and SEO optimization. Integrated with WordPress API for content management. Built with Next.js for server-side rendering and optimal performance.",
    tech: [
      "Next.js",
      "React.js",
      "Node.js",
      "MongoDB",
      "WordPress API",
      "Tailwind CSS",
    ],
    github: "https://github.com/OlaIsraelI",
    live: "https://github.com/OlaIsraelI",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
  {
    title: "E-Commerce Webstore with Payment Integration",
    description:
      "Built a full-featured e-commerce webstore with product catalog, shopping cart, user authentication, and secure payment processing. Implemented Stripe payment integration, order management system, and admin dashboard for inventory control.",
    tech: [
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe API",
      "Tailwind CSS",
      "JWT Authentication",
    ],
    github: "https://github.com/OlaIsraelI/ecommerce-webstore",
    live: "https://ecommerce-webstore.vercel.app",
    image: "/placeholder.svg?height=200&width=400",
    image_dark: "/placeholder.dark.svg?height=200&width=400",
  },
];

export const experience = [
  {
    title: "Data Science Program",
    company: "ALX",
    period: "2026",
    location: "Remote",
    description:
      "Currently enrolled in ALX Data Science program, building skills in data analysis, machine learning, and data visualization.",
    achievements: [
      "Learning data analysis and visualization techniques",
      "Building skills in Python for data science",
      "Understanding machine learning fundamentals",
    ],
  },
  {
    title: "Cyber Security Program",
    company: "ALX",
    period: "2025",
    location: "Remote",
    description:
      "Completed ALX Cyber Security program, gaining foundational knowledge in security principles and practices.",
    achievements: [
      "Learned security fundamentals and best practices",
      "Studied threat detection and risk management",
      "Built understanding of security frameworks",
    ],
  },
  {
    title: "AI Essential Tools Program",
    company: "ALX",
    period: "2024",
    location: "Remote",
    description:
      "Completed ALX AI Essential Tools program, learning how to leverage AI for productivity, research, and content creation.",
    achievements: [
      "Gained proficiency in ChatGPT, Claude AI, and other AI tools",
      "Learned AI-powered research and content planning techniques",
      "Applied AI tools for SEO research and content optimization",
    ],
  },
  {
    title: "Software Engineering Program",
    company: "Gomycode",
    period: "2024",
    location: "Remote",
    description:
      "Completed Gomycode Software Engineering program, building full-stack web development skills.",
    achievements: [
      "Built full-stack web applications using React, Node.js, and MongoDB",
      "Developed RESTful APIs with JWT authentication",
      "Created responsive web applications with modern frameworks",
      "Deployed web applications to Vercel and other platforms",
    ],
  },
  {
    title: "Self-Directed Learning & Projects",
    company: "Independent",
    period: "2021 - Present",
    location: "Remote",
    description:
      "Continuously learning and building projects to develop practical skills in content writing, SEO, and web development.",
    achievements: [
      "Built SEO-optimized portfolio website with Next.js and Tailwind CSS",
      "Developed e-commerce webstore with Stripe payment integration",
      "Wrote 35+ SEO-optimized blog articles and technical content",
      "Designed email marketing campaigns with Klaviyo and Mailchimp",
      "Used Claude AI, ChatGPT, and DeepSeek for content research and planning",
      "Studied SEO best practices and applied them to content creation",
      "Used SEMrush for keyword research and content optimization",
    ],
  },
];
