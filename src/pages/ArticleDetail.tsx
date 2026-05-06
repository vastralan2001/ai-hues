import { useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, ThumbsUp, ThumbsDown, Mail, Twitter, Linkedin } from 'lucide-react'
import { projects } from '../data/projects'

/* ------------------------------------------------------------------ */
/*  Article data (mirrors Articles.tsx)                                */
/* ------------------------------------------------------------------ */

const featuredArticle = {
  id: 0,
  title: 'How to Choose a Backend Without Reading a Single Line of Code',
  category: 'Backend',
  readTime: 12,
  excerpt:
    'Picking the right backend can feel overwhelming when you are not a developer. This guide breaks down the essential questions to ask — like how many users you expect, whether you need real-time updates, and what your budget looks like — then matches those needs to the right open-source tools.',
  authorName: 'Jamie Chen',
  authorRole: 'Founder Educator',
  image: '/article-guide-1.jpg',
}

const articles = [
  {
    id: 1,
    title: 'React: The UI Library That Changed Everything',
    category: 'Frontend',
    readTime: 8,
    excerpt:
      'React introduced the concept of component-based architecture to the masses. Learn why it remains the most popular choice for building modern web interfaces and how its ecosystem keeps growing.',
    authorName: 'Maya Patel',
    authorRole: 'Frontend Lead',
    image: '/article-guide-2.jpg',
  },
  {
    id: 2,
    title: 'Why We Love Next.js for Production Apps',
    category: 'Frontend',
    readTime: 10,
    excerpt:
      'Next.js combines the best of React with server-side rendering, static site generation, and API routes. This guide explains when to use each feature and why it is our go-to recommendation.',
    authorName: 'David Park',
    authorRole: 'Full-Stack Developer',
    image: '/article-guide-3.jpg',
  },
  {
    id: 3,
    title: 'Docker 101: Containerize Your First App',
    category: 'DevOps',
    readTime: 7,
    excerpt:
      'Containers sound intimidating but are surprisingly simple once you understand the basics. Walk through creating your first Dockerfile, building an image, and running a container locally.',
    authorName: 'Sarah Nguyen',
    authorRole: 'DevOps Engineer',
    image: '/showcase-builder-1.jpg',
  },
  {
    id: 4,
    title: 'Getting Started with LangChain',
    category: 'AI/ML',
    readTime: 9,
    excerpt:
      'LangChain makes it easy to build applications powered by large language models. This primer covers chains, agents, and memory — the three concepts every builder should know.',
    authorName: 'Aiden Brooks',
    authorRole: 'AI Researcher',
    image: '/showcase-builder-2.jpg',
  },
  {
    id: 5,
    title: 'PostgreSQL vs. MongoDB: The Non-Technical Guide',
    category: 'Database',
    readTime: 6,
    excerpt:
      'Relational or document? Structured or flexible? We break down the trade-offs between PostgreSQL and MongoDB without using a single line of database jargon.',
    authorName: 'Emma Torres',
    authorRole: 'Data Architect',
    image: '/showcase-builder-3.jpg',
  },
  {
    id: 6,
    title: 'Building Mobile Apps with React Native',
    category: 'Mobile',
    readTime: 11,
    excerpt:
      'Write once, run everywhere. React Native lets you build iOS and Android apps using JavaScript. This guide covers setup, navigation, and publishing your first app to the stores.',
    authorName: 'Lucas Kim',
    authorRole: 'Mobile Developer',
    image: '/showcase-project-1.jpg',
  },
  {
    id: 7,
    title: 'CI/CD for Indie Builders: A Practical Pipeline',
    category: 'DevOps',
    readTime: 8,
    excerpt:
      'Continuous integration and deployment do not have to be enterprise-grade complexity. Set up a simple CI/CD pipeline using GitHub Actions that tests and deploys your project automatically.',
    authorName: 'Nina Foster',
    authorRole: 'Platform Engineer',
    image: '/showcase-project-2.jpg',
  },
  {
    id: 8,
    title: 'Understanding REST vs. GraphQL APIs',
    category: 'Backend',
    readTime: 7,
    excerpt:
      'Both REST and GraphQL help your frontend talk to your backend, but they approach the problem very differently. Learn which fits your project based on data shape and team size.',
    authorName: 'Omar Hassan',
    authorRole: 'API Designer',
    image: '/showcase-project-3.jpg',
  },
  {
    id: 9,
    title: 'Machine Learning for Web Developers',
    category: 'AI/ML',
    readTime: 13,
    excerpt:
      'You do not need a PhD to add ML features to your web app. From recommendation engines to image recognition, discover how to integrate pre-trained models into your stack.',
    authorName: 'Rachel Lee',
    authorRole: 'ML Engineer',
    image: '/article-guide-1.jpg',
  },
]

const allArticles = [featuredArticle, ...articles]

/* ------------------------------------------------------------------ */
/*  Category -> hue mapping for related projects                       */
/* ------------------------------------------------------------------ */

const categoryToHue: Record<string, string> = {
  Frontend: 'frontend',
  Backend: 'backend',
  DevOps: 'devops',
  'AI/ML': 'aiml',
  Database: 'data',
  Mobile: 'mobile',
}

/* ------------------------------------------------------------------ */
/*  Full article contents                                               */
/* ------------------------------------------------------------------ */

const articleContents: Record<number, string> = {
  0: `<p>When you are building a product for the first time, the backend can feel like a mysterious black box. You have heard the word thrown around in meetings, seen it on job postings, and maybe even nodded along when a developer mentioned "API endpoints" or "database schemas." But what does it actually mean for your product?</p>

<p>At its simplest, the backend is everything that happens behind the curtain. When a user fills out a form on your website, the backend receives that data, stores it safely, and decides what to do next. When they log in, the backend checks their password and remembers who they are. It is the engine room of your application, and choosing the right one matters more than you might think.</p>

<p>The good news is that you do not need to be a developer to make a smart choice. The secret lies in asking the right questions. <strong>How many users do you expect in the first six months?</strong> A tool that works beautifully for a thousand users might struggle with a million. Do you need real-time features like live chat or notifications? That changes the architecture entirely. What is your budget? Open-source backends are free to use, but they still require hosting, which can range from a few dollars to thousands per month.</p>

<p>Another factor that is easy to overlook is the learning curve of your team. If you are working with developers who already know Python, a Python-based backend like Django or FastAPI will get you to market faster. If your team is more comfortable with JavaScript, Node.js and Express are natural fits. The best technology is the one your team can ship with confidently.</p>

<p>Let us talk about some popular open-source options. <strong>Express</strong> is minimal and flexible, great for teams that want full control. <strong>Django</strong> comes with everything built-in — authentication, admin panel, security features — making it ideal for founders who want to move fast. <strong>Supabase</strong> offers a Firebase-like experience with a PostgreSQL database underneath, giving you both simplicity and power.</p>

<p><strong>Key Takeaways:</strong></p>
<ul>
<li>Start by defining your user count, budget, and real-time needs before picking a backend</li>
<li>Match your backend choice to your team's existing skills for faster development</li>
<li>Express offers flexibility, Django offers speed, and Supabase offers simplicity</li>
<li>Open-source backends save on licensing costs but still need hosting infrastructure</li>
</ul>`,

  1: `<p>If you have ever visited a modern website and marveled at how smoothly everything works — the buttons that respond instantly, the pages that update without reloading, the interfaces that feel like native apps — there is a good chance React is working behind the scenes.</p>

<p>React is a JavaScript library created by Meta (formerly Facebook) that has fundamentally changed how developers build user interfaces. But here is the thing: you do not need to understand the technical details to appreciate what it does.</p>

<p>Think of React as a set of building blocks. Just like LEGO bricks can be combined to create anything from a simple house to an elaborate castle, React components can be assembled to build anything from a basic blog to a complex dashboard. Each component is self-contained, reusable, and easy to understand.</p>

<p>For non-technical founders, React matters because it makes development faster and more predictable. When your developer says they are using React, that means your product will likely have a smooth, responsive user interface. It will also be easier to find developers who can work on it, since React is the most popular UI library in the world. Changes and updates can be made more quickly because each piece of the interface lives in its own tidy module.</p>

<p>The ecosystem around React is enormous. Tools like Next.js, React Native, and countless component libraries extend what React can do. This means you are not just choosing a UI library — you are joining a massive community of builders who contribute tools, tutorials, and support every single day.</p>

<p><strong>Key Takeaways:</strong></p>
<ul>
<li>React is the most popular tool for building modern web interfaces</li>
<li>It uses a component-based approach that makes development faster and more maintainable</li>
<li>The React ecosystem includes tools for mobile apps (React Native) and full-stack apps (Next.js)</li>
<li>Finding React developers is easier than for almost any other framework</li>
</ul>`,

  2: `<p>There comes a point in every product journey where a simple client-side app is no longer enough. You need pages that load instantly for SEO, API routes that handle form submissions securely, and images that are optimized automatically. That is exactly where Next.js shines.</p>

<p>Next.js is a framework built on top of React that adds superpowers for production applications. Imagine React as a talented musician who plays beautiful solos. Next.js is the full orchestra that turns those solos into a symphony — adding server-side rendering, static generation, API routes, and image optimization out of the box.</p>

<p>For founders, the biggest benefit of Next.js is <strong>performance without complexity</strong>. Your marketing pages can be statically generated, meaning they load incredibly fast and rank well on search engines. Your dashboard pages can be server-rendered, meaning they always show fresh data. And your API endpoints live in the same codebase, making development simpler for your team.</p>

<p>Companies like Netflix, Uber, and Starbucks use Next.js for a reason. It handles the heavy lifting of production deployments so your team can focus on building features that matter to your users. The framework also includes built-in TypeScript support, fast refresh during development, and automatic code splitting.</p>

<p>Perhaps the most compelling reason to choose Next.js is the developer experience. Happy developers ship faster, and Next.js is consistently rated as one of the most pleasant frameworks to work with. When your team enjoys their tools, the quality of your product improves naturally.</p>

<p><strong>Key Takeaways:</strong></p>
<ul>
<li>Next.js adds server-side rendering, static generation, and API routes to React</li>
<li>It improves SEO and performance without requiring additional infrastructure</li>
<li>Static pages load fast for marketing, while server pages stay fresh for dashboards</li>
<li>API routes in the same codebase simplify development and deployment</li>
</ul>`,

  3: `<p>Picture this: your developer says the app works on their computer, but when you try to deploy it, everything breaks. Dependencies clash, configuration files are missing, and you spend hours troubleshooting instead of shipping. This is the exact problem Docker was built to solve.</p>

<p>Docker is a tool that packages your application into a "container" — a lightweight, self-contained unit that includes everything your app needs to run. Think of it like a shipping container for software. No matter what port it arrives at, the contents inside are exactly the same and work exactly as expected.</p>

<p>The magic of containers is consistency. When your app runs inside a Docker container, it behaves identically on your developer's laptop, your staging server, and your production environment. This eliminates the classic "it works on my machine" problem and saves countless hours of debugging.</p>

<p>For non-technical founders, Docker means <strong>faster deployments and fewer surprises</strong>. Your team can update the application, build a new container, and deploy it with confidence knowing nothing will break. It also makes scaling easier — when you need more capacity, you simply spin up more containers.</p>

<p>Getting started with Docker is surprisingly approachable. Your first Dockerfile might be just a few lines long. From there, you can build more complex setups with Docker Compose, which orchestrates multiple containers working together — your app, your database, and your cache, all running in harmony.</p>

<p><strong>Key Takeaways:</strong></p>
<ul>
<li>Docker containers ensure your app runs the same way everywhere</li>
<li>They eliminate environment-related bugs and deployment surprises</li>
<li>Docker Compose lets you run your entire stack with a single command</li>
<li>Containers make scaling your application much simpler</li>
</ul>`,

  4: `<p>Artificial intelligence is no longer just for research labs and tech giants. With tools like LangChain, any developer can build applications that understand natural language, answer questions, and even make decisions. As a founder, this opens doors you might not have thought possible.</p>

<p>LangChain is a framework that simplifies working with large language models — the same technology that powers ChatGPT. But instead of just sending a message and getting a response, LangChain lets you build sophisticated workflows. You can connect an AI to your database, let it search your documents, and even chain multiple AI calls together to solve complex problems.</p>

<p>The three concepts every founder should know are <strong>chains, agents, and memory</strong>. Chains are pipelines that connect multiple steps — like fetching data, processing it with AI, and formatting the result. Agents are AI systems that can decide which tools to use on their own. Memory lets your AI remember previous conversations, making interactions feel natural and contextual.</p>

<p>Imagine a customer support bot that remembers every previous conversation with a user, can search your help documentation for answers, and knows when to escalate to a human. LangChain makes building this kind of system achievable for small teams without hiring AI researchers.</p>

<p>The framework supports multiple language models, so you are not locked into a single provider. You can start with OpenAI's GPT models and switch to open-source alternatives as your needs evolve. This flexibility is crucial for startups that need to control costs while experimenting.</p>

<p><strong>Key Takeaways:</strong></p>
<ul>
<li>LangChain simplifies building AI-powered applications with large language models</li>
<li>Chains let you create multi-step workflows that combine AI with your data</li>
<li>Agents can autonomously decide which tools to use for a given task</li>
<li>Memory enables context-aware conversations that feel natural to users</li>
</ul>`,

  5: `<p>Choosing a database is one of those decisions that feels permanent, and in many ways, it is. Your database holds everything — user accounts, product catalogs, order histories, and every piece of data your business depends on. So how do you choose between PostgreSQL and MongoDB without drowning in technical jargon?</p>

<p>Here is the simplest way to think about it. <strong>PostgreSQL is like a meticulously organized filing cabinet.</strong> Every document has a specific place, and there are strict rules about what can go where. This structure makes it incredibly reliable for applications where data integrity is critical — think financial transactions, user authentication, and inventory management.</p>

<p><strong>MongoDB is like a flexible notebook.</strong> You can jot down anything, rearrange pages easily, and add new sections without worrying about predefined formats. This flexibility makes it ideal for applications where data shapes change frequently — think content management, product catalogs with varying attributes, and rapid prototypes.</p>

<p>For most startups, PostgreSQL is the safer default choice. It has been around for decades, has an enormous community, and handles complex queries beautifully. If your application needs to generate reports, analyze trends, or enforce strict data rules, PostgreSQL will serve you well.</p>

<p>MongoDB shines when your data is unpredictable. If you are building a content platform where each article might have different fields, or a product catalog where items have wildly different attributes, MongoDB's flexible document model saves development time. It also scales horizontally with less effort for very high-traffic applications.</p>

<p><strong>Key Takeaways:</strong></p>
<ul>
<li>PostgreSQL offers structure and reliability — great for transactional data</li>
<li>MongoDB offers flexibility — ideal for evolving or unpredictable data shapes</li>
<li>Most startups should default to PostgreSQL for its maturity and community support</li>
<li>Consider MongoDB when your data structure varies significantly between records</li>
</ul>`,

  6: `<p>There was a time when building a mobile app meant hiring two separate teams — one for iOS and one for Android. Each team would write the same features in different languages, using different tools, creating twice the work and twice the potential for inconsistency. React Native changed that equation entirely.</p>

<p>React Native lets developers build native mobile apps using JavaScript and React. The same skills your web team already has can now be applied to mobile development. You write your app once, and it compiles to true native code for both iOS and Android. Users cannot tell the difference, and your team ships faster.</p>

<p>The approach is simple in concept: you build your interface using React components, and React Native translates those components into their native equivalents. A button becomes a native iOS button on iPhones and a native Android button on Android devices. This is why React Native apps feel genuinely native — because they are.</p>

<p>For founders, the cost savings are significant. <strong>One development team instead of two.</strong> One codebase to maintain. One release cycle to manage. Companies like Facebook, Instagram, Shopify, and Discord have all built substantial parts of their mobile apps with React Native, proving it works at scale.</p>

<p>Getting started is straightforward for any developer familiar with React. The setup involves installing a few tools, creating a new project, and running it on a simulator. Within minutes, you can see your code running on a virtual phone. From there, you can add navigation, connect to APIs, and eventually publish to the App Store and Google Play.</p>

<p><strong>Key Takeaways:</strong></p>
<ul>
<li>React Native lets one team build for both iOS and Android using JavaScript</li>
<li>Apps compile to true native code, so users get authentic native performance</li>
<li>Major apps like Instagram and Discord use React Native at massive scale</li>
<li>Your existing web team can transition to mobile with minimal retraining</li>
</ul>`,

  7: `<p>When you are a small team shipping fast, the last thing you want is a deployment process that feels like a ritual. Copying files manually, running tests by hand, and hoping nothing breaks when you push to production. CI/CD exists to eliminate exactly this kind of stress.</p>

<p>CI/CD stands for Continuous Integration and Continuous Deployment. In plain English, it means <strong>every time your team pushes code, it gets automatically tested and deployed</strong>. If the tests pass, your changes go live without anyone lifting a finger. If something breaks, you know immediately rather than finding out from an angry customer.</p>

<p>GitHub Actions is a fantastic entry point for indie builders. It is free for public repositories and generous for private ones. You define your pipeline in a simple YAML file that lives right in your repository — no external services to configure, no complex setup processes to endure.</p>

<p>A basic pipeline might look like this: your developer pushes code to GitHub, GitHub Actions runs your test suite, checks the code formatting, builds the application, and deploys it to your hosting provider. The whole process takes a few minutes and happens entirely in the background.</p>

<p>The peace of mind this brings is hard to overstate. You can make small improvements to your product throughout the day, push them confidently, and know they will reach your users quickly and safely. This rapid feedback loop is what separates teams that ship daily from those that ship monthly.</p>

<p><strong>Key Takeaways:</strong></p>
<ul>
<li>CI/CD automates testing and deployment every time code is pushed</li>
<li>GitHub Actions is free, simple to set up, and integrates directly with your repository</li>
<li>Pipelines are defined in YAML files that live alongside your code</li>
<li>Automated deployments let you ship improvements daily instead of monthly</li>
</ul>`,

  8: `<p>Your frontend and backend need to talk to each other, and APIs are the telephone lines that make that conversation possible. But not all telephone lines work the same way. REST and GraphQL are the two most popular approaches, and understanding their differences will help you make better architectural decisions.</p>

<p><strong>REST is the classic approach.</strong> Think of it as calling a restaurant to order food. You have a specific number for each type of request — one number for the menu, another for placing an order, another for checking delivery status. Each endpoint does one thing, and it does it well. REST is simple, predictable, and universally understood.</p>

<p><strong>GraphQL is the modern alternative.</strong> Imagine instead calling a concierge who can handle any request. You ask for exactly what you want — the menu, your order status, and the estimated delivery time — and you get all of it in a single call. No more making multiple requests or receiving data you do not need.</p>

<p>For smaller teams and simpler applications, REST is usually the right choice. It is easier to learn, has better tooling support, and most developers are already familiar with it. Your team can be productive from day one without a steep learning curve.</p>

<p>GraphQL becomes valuable as your application grows complex. When your frontend needs data from multiple sources, when different pages need different combinations of information, or when mobile apps need to minimize data transfer — GraphQL's flexibility pays dividends. The trade-off is added complexity in setup and maintenance.</p>

<p><strong>Key Takeaways:</strong></p>
<ul>
<li>REST uses separate endpoints for each type of data — simple and predictable</li>
<li>GraphQL lets you request exactly the data you need in a single call</li>
<li>Start with REST for its simplicity and broad developer familiarity</li>
<li>Consider GraphQL when your app has complex data needs or mobile clients</li>
</ul>`,

  9: `<p>Machine learning used to be a field reserved for PhD researchers working at tech giants with unlimited compute budgets. That has changed. Today, a web developer with basic JavaScript knowledge can add recommendation engines, image recognition, and natural language processing to their applications in an afternoon.</p>

<p>The secret is <strong>pre-trained models</strong>. Instead of building machine learning models from scratch — which requires massive datasets, specialized knowledge, and weeks of training — you can use models that have already been trained on enormous amounts of data. These models are like hiring an expert who has already studied for years and is ready to work.</p>

<p>Services like TensorFlow.js let you run machine learning directly in the browser. Want to add a feature that categorizes user-uploaded images? There is a pre-trained model for that. Need to analyze the sentiment of customer reviews? There is a model for that too. Most of these models are open-source and free to use.</p>

<p>For founders, the implication is enormous. You can add AI features to your product without hiring a dedicated ML team. Your existing web developers can integrate these capabilities using familiar tools and workflows. This democratization of AI is one of the biggest opportunities in modern software development.</p>

<p>Start small. Add a simple recommendation widget. Build a search feature that understands natural language. Create a content moderation tool that flags problematic posts automatically. Each of these features enhances your product, delights your users, and differentiates you from competitors — all without a single data scientist on payroll.</p>

<p><strong>Key Takeaways:</strong></p>
<ul>
<li>Pre-trained models let you add ML features without building models from scratch</li>
<li>TensorFlow.js runs machine learning directly in the browser with JavaScript</li>
<li>Your existing web team can integrate AI features using familiar tools</li>
<li>Start with simple features like recommendations or image categorization</li>
</ul>`,
}

/* ------------------------------------------------------------------ */
/*  Author bios                                                          */
/* ------------------------------------------------------------------ */

const authorBios: Record<string, string> = {
  'Jamie Chen': 'Jamie helps non-technical founders navigate the world of open-source tools with confidence and clarity.',
  'Maya Patel': 'Maya has spent a decade building user interfaces and believes great design should feel invisible.',
  'David Park': 'David specializes in production-ready applications and loves finding the pragmatic solution to every problem.',
  'Sarah Nguyen': 'Sarah makes DevOps approachable for small teams and believes automation is a founder\'s best friend.',
  'Aiden Brooks': 'Aiden explores the frontier of AI tools and translates breakthrough research into practical applications.',
  'Emma Torres': 'Emma designs data systems that scale gracefully and believes every founder deserves a solid data foundation.',
  'Lucas Kim': 'Lucas has shipped apps to millions of users and knows the shortcuts that save months of development.',
  'Nina Foster': 'Nina builds deployment pipelines that just work, so teams can focus on features instead of infrastructure.',
  'Omar Hassan': 'Omar designs APIs that developers love to use and writes about making technical decisions without the jargon.',
  'Rachel Lee': 'Rachel bridges the gap between research and production, helping teams ship ML features in record time.',
}

/* ------------------------------------------------------------------ */
/*  Easing curves                                                       */
/* ------------------------------------------------------------------ */

const easeOutExpo: [number, number, number, number] = [0.19, 1, 0.22, 1]
const easeSmooth: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]

/* ------------------------------------------------------------------ */
/*  Component                                                           */
/* ------------------------------------------------------------------ */

export default function ArticleDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null)

  const articleId = parseInt(id ?? '0', 10)
  const article = allArticles.find((a) => a.id === articleId) ?? featuredArticle

  const handleSubscribe = () => {
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 4000)
    }
  }

  /* Related projects based on category */
  const relatedProjects = useMemo(() => {
    const hue = categoryToHue[article.category]
    if (!hue) return projects.slice(0, 3)
    const matched = projects.filter((p) => p.hue === hue)
    return matched.length >= 3 ? matched.slice(0, 3) : [...matched, ...projects.filter((p) => p.hue !== hue)].slice(0, 3)
  }, [article.category])

  /* Related articles (same category, excluding current) */
  const relatedArticles = useMemo(() => {
    return allArticles
      .filter((a) => a.id !== article.id && a.category === article.category)
      .slice(0, 3)
  }, [article.id, article.category])

  /* Fallback if not enough same-category articles */
  const fallbackArticles = useMemo(() => {
    if (relatedArticles.length > 0) return relatedArticles
    return allArticles.filter((a) => a.id !== article.id).slice(0, 3)
  }, [relatedArticles, article.id])

  /* Parse content into paragraphs and lists */
  const contentHtml = articleContents[article.id] ?? articleContents[0]

  /* Share URLs */
  const shareUrl = typeof window !== 'undefined' ? window.location.href : ''
  const shareText = encodeURIComponent(article.title)
  const twitterShare = `https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`
  const linkedinShare = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-warm-off-white min-h-screen"
    >
      {/* ========== HERO BANNER ========== */}
      <section className="relative w-full h-[360px] md:h-[480px] lg:h-[520px] overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

        {/* Top nav bar inside hero */}
        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <button
              onClick={() => navigate('/articles')}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-body-sm font-medium transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Articles
            </button>
          </div>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeOutExpo }}
            >
              {/* Category badge + read time */}
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-warm-coral text-white text-caption font-medium">
                  {article.category}
                </span>
                <span className="text-caption text-white/70 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime} min read
                </span>
              </div>

              <h1 className="text-display-md text-white max-w-[800px]">
                {article.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== CONTENT AREA ========== */}
      <section className="py-10 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">

            {/* ---- LEFT COLUMN: Article Content (~65%) ---- */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: easeOutExpo }}
              className="w-full lg:w-[65%]"
            >
              {/* Breadcrumb */}
              <nav className="mb-6">
                <ol className="flex items-center gap-2 text-body-sm">
                  <li>
                    <button
                      onClick={() => navigate('/articles')}
                      className="text-warm-coral hover:text-coral-hover transition-colors duration-200 font-medium"
                    >
                      Articles
                    </button>
                  </li>
                  <li className="text-light-gray">/</li>
                  <li className="text-muted-charcoal">{article.category}</li>
                </ol>
              </nav>

              {/* Author + Date */}
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-pale-gray">
                <div className="w-11 h-11 rounded-full bg-sage-400/20 flex items-center justify-center text-sage-accent font-heading font-semibold text-[15px]">
                  {article.authorName.charAt(0)}
                </div>
                <div>
                  <p className="text-body text-charcoal font-medium">
                    {article.authorName}
                  </p>
                  <p className="text-caption text-light-gray">
                    {article.authorRole} · Published May 2026
                  </p>
                </div>
              </div>

              {/* Article Body */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: easeSmooth }}
                className="article-body text-body text-muted-charcoal space-y-5 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />

              {/* Feedback */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="mt-12 pt-8 border-t border-pale-gray"
              >
                <p className="text-body text-charcoal font-medium mb-4">
                  Was this helpful?
                </p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setFeedback('up')}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-200 ${
                      feedback === 'up'
                        ? 'bg-sage-400/10 border-sage-accent text-sage-accent'
                        : 'border-pale-gray text-muted-charcoal hover:border-sage-accent hover:text-sage-accent'
                    }`}
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span className="text-body-sm font-medium">Yes</span>
                  </button>
                  <button
                    onClick={() => setFeedback('down')}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all duration-200 ${
                      feedback === 'down'
                        ? 'bg-rose-600/10 border-rose-600 text-rose-600'
                        : 'border-pale-gray text-muted-charcoal hover:border-rose-600 hover:text-rose-600'
                    }`}
                  >
                    <ThumbsDown className="w-4 h-4" />
                    <span className="text-body-sm font-medium">No</span>
                  </button>
                  {feedback && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-body-sm text-sage-accent font-medium ml-2"
                    >
                      Thanks for your feedback!
                    </motion.span>
                  )}
                </div>
              </motion.div>
            </motion.div>

            {/* ---- RIGHT COLUMN: Sidebar (~35%) ---- */}
            <aside className="w-full lg:w-[35%] space-y-8">
              {/* Author Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.25, ease: easeOutExpo }}
                className="bg-white rounded-[16px] p-6 shadow-card"
              >
                <h3 className="text-label text-light-gray mb-4">About the Author</h3>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-sage-400/20 flex items-center justify-center text-sage-accent font-heading font-semibold text-[16px]">
                    {article.authorName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-body text-charcoal font-medium">
                      {article.authorName}
                    </p>
                    <p className="text-caption text-light-gray">{article.authorRole}</p>
                  </div>
                </div>
                <p className="text-body-sm text-muted-charcoal">
                  {authorBios[article.authorName] ?? 'Experienced technologist passionate about helping founders build great products.'}
                </p>
              </motion.div>

              {/* Related Projects */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.35, ease: easeOutExpo }}
              >
                <h3 className="text-label text-light-gray mb-4">Related Projects</h3>
                <div className="space-y-4">
                  {relatedProjects.map((project) => (
                    <div
                      key={project.id}
                      className="bg-white rounded-[12px] p-4 shadow-card hover:shadow-card-hover transition-all duration-200 cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-heading font-bold text-[12px] shrink-0"
                          style={{ backgroundColor: project.hue ? undefined : '#6A9E84' }}
                        >
                          <div
                            className="w-full h-full rounded-lg flex items-center justify-center"
                            style={{ backgroundColor: project.hue === 'frontend' ? '#E07A5F' : project.hue === 'backend' ? '#B8A9C9' : project.hue === 'devops' ? '#81B29A' : project.hue === 'aiml' ? '#E9C46A' : project.hue === 'data' ? '#C8553D' : project.hue === 'mobile' ? '#5E81AC' : '#6A9E84' }}
                          >
                            {project.name.charAt(0)}
                          </div>
                        </div>
                        <div className="min-w-0">
                          <p className="text-body-sm text-charcoal font-medium truncate">
                            {project.name}
                          </p>
                          <p className="text-caption text-light-gray truncate">
                            {project.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Related Articles */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.45, ease: easeOutExpo }}
              >
                <h3 className="text-label text-light-gray mb-4">Related Articles</h3>
                <div className="space-y-3">
                  {fallbackArticles.map((ra) => (
                    <button
                      key={ra.id}
                      onClick={() => navigate(`/article/${ra.id}`)}
                      className="w-full text-left bg-white rounded-[12px] p-4 shadow-card hover:shadow-card-hover transition-all duration-200 group"
                    >
                      <p className="text-body-sm text-charcoal font-medium leading-snug group-hover:text-warm-coral transition-colors duration-200">
                        {ra.title}
                      </p>
                      <p className="text-caption text-light-gray mt-1 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {ra.readTime} min read
                      </p>
                    </button>
                  ))}
                </div>
              </motion.div>

              {/* Share */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.55, ease: easeOutExpo }}
                className="bg-white rounded-[16px] p-6 shadow-card"
              >
                <h3 className="text-label text-light-gray mb-4">Share</h3>
                <div className="flex items-center gap-3">
                  <a
                    href={twitterShare}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1DA1F2]/10 text-[#1DA1F2] hover:bg-[#1DA1F2]/20 transition-all duration-200"
                  >
                    <Twitter className="w-4 h-4" />
                    <span className="text-body-sm font-medium">Twitter</span>
                  </a>
                  <a
                    href={linkedinShare}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2]/20 transition-all duration-200"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span className="text-body-sm font-medium">LinkedIn</span>
                  </a>
                </div>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>

      {/* ========== NEWSLETTER CTA ========== */}
      <section className="py-16 md:py-24 bg-soft-cream">
        <div className="max-w-[600px] mx-auto px-4 sm:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="text-h2 text-charcoal"
          >
            Get the Latest Guides
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity:1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-body text-muted-charcoal mt-3"
          >
            New articles weekly. No spam. Unsubscribe anytime.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-6 flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-light-gray" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
                placeholder="your@email.com"
                className="w-full pl-11 pr-4 py-3.5 bg-white border-2 border-pale-gray rounded-xl text-body text-charcoal placeholder:text-light-gray outline-none transition-all duration-200 focus:border-warm-coral focus:shadow-[0_0_0_4px_rgba(224,122,95,0.12)]"
              />
            </div>
            <button
              onClick={handleSubscribe}
              className="inline-flex items-center justify-center gap-2 bg-warm-coral text-white font-heading font-medium text-[15px] px-6 py-3.5 rounded-xl transition-all duration-200 hover:bg-coral-hover hover:-translate-y-[1px] hover:shadow-[0_4px_16px_rgba(224,122,95,0.25)] active:translate-y-0 shrink-0"
            >
              Subscribe
            </button>
          </motion.div>

          {subscribed && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="text-body-sm text-sage-accent mt-3 font-medium"
            >
              Welcome to the Library!
            </motion.p>
          )}
        </div>
      </section>
    </motion.div>
  )
}
