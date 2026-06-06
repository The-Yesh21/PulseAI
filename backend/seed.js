import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import User from './models/User.js';
import Newsletter from './models/Newsletter.js';
import Article from './models/Article.js';
import Bookmark from './models/Bookmark.js';

dotenv.config();

const newslettersData = [
  {
    name: 'TLDR Tech',
    category: 'Tech & Dev',
    description: 'Bite-sized tech news for software developers. Keep up to date with the latest developer tools, open-source projects, and industry trends without the fluff.',
    rssUrl: 'https://tldr.tech/rss'
  },
  {
    name: 'Superhuman AI',
    category: 'AI & ML',
    description: 'Learn how to leverage AI to boost your productivity. Get news on ChatGPT, Claude, Midjourney, and actionable guides on prompt engineering.',
    rssUrl: 'https://superhuman.ai/rss'
  },
  {
    name: 'Morning Brew',
    category: 'Finance & Business',
    description: 'The daily email newsletter that covers the latest news from Wall St. to Silicon Valley. Informative, engaging, and witty.',
    rssUrl: 'https://morningbrew.com/rss'
  },
  {
    name: 'The Batch by DeepLearning.ai',
    category: 'AI & ML',
    description: 'Curated AI news and analysis by Andrew Ng. Deep dive into neural network papers, machine learning operations (MLOps), and AI ethics.',
    rssUrl: 'https://deeplearning.ai/the-batch/rss'
  },
  {
    name: 'Hacker News Digest',
    category: 'Tech & Dev',
    description: 'Top-rated tech stories, startups, coding advice, and philosophical discussions curated from Y Combinator\'s Hacker News homepage.',
    rssUrl: 'https://hnrss.github.io/frontpage'
  },
  {
    name: 'Pragmatic Engineer',
    category: 'Tech & Dev',
    description: 'The #1 newsletter for software engineering managers, tech leads, and developers. Real-world insights on high-growth engineering organizations.',
    rssUrl: 'https://pragmaticengineer.com/rss'
  },
  {
    name: 'Finimize',
    category: 'Finance & Business',
    description: 'Understand the financial markets in less than three minutes. Simple, concise breakdown of global economic events and investment trends.',
    rssUrl: 'https://finimize.com/rss'
  }
];

const articlesData = (newsletterMap) => [
  {
    newsletterId: newsletterMap['TLDR Tech'],
    title: 'React 19 goes General Availability: What you need to know',
    summary: 'The React team has officially released React 19 to GA. This version introduces Server Actions, Action hooks, the new React Compiler, and built-in support for asset loading.',
    content: `After months in release candidate status, React 19 is now officially generally available (GA). This is one of the most substantial upgrades in years, focusing heavily on reducing the boilerplate code developers write for data fetching, form handling, and performance optimizations.

Here are the headline features:
1. **The React Compiler**: Formerly known as React Forget, the compiler is now live. It automatically memoizes component trees, eliminating the manual use of useMemo and useCallback in 90% of cases.
2. **Server Actions**: Direct execution of server-side code from the client. Useful for database writes and secure form operations.
3. **Action Hooks**: Introducing useActionState, useFormStatus, and useOptimistic to dramatically simplify form loading, validation, and optimistic UI updates.
4. **Document Metadata**: Native support for tags like <title>, <meta>, and <link> without needing external packages like React Helmet.

To upgrade, run "npm install react@latest react-dom@latest". Ensure your project uses Vite or next-generation frameworks to unlock full server action benefits.`,
    source: 'TLDR Tech',
    publishedAt: new Date(Date.now() - 3600000 * 2), // 2 hours ago
    aiSummary: `### 💡 Key Takeaway
React 19 GA is officially out, introducing automated memoization via the React Compiler and simplifying forms and data mutation through native Server Actions and Action hooks.

### 🔑 Key Insights
- **Zero-Boilerplate Memoization**: The new React Compiler automatically handles caching, reducing the need for \`useMemo\` and \`useCallback\`.
- **Form State Revolution**: New hooks like \`useActionState\` and \`useOptimistic\` natively manage pending states and database response previews.
- **Header Injection**: Native metadata support eliminates package dependencies like React Helmet for SEO tags.

### 📝 Executive Summary
React 19 represents a paradigm shift from manual performance tuning to compiler-led optimization, while bridging client-server state through Server Actions. Developers can expect cleaner component files and faster loading states out of the box.`
  },
  {
    newsletterId: newsletterMap['Superhuman AI'],
    title: 'Claude 3.5 Sonnet sets new benchmarks in coding and reasoning',
    summary: 'Anthropic has announced its latest LLM model, Claude 3.5 Sonnet. It outperforms rivals including GPT-4o on graduate-level reasoning and software engineering tasks.',
    content: `Anthropic has raised the bar in the generative AI race with the release of Claude 3.5 Sonnet. Available immediately on Claude.ai and the API, this model represents a major leap in coding capabilities, logical reasoning, and visual understanding.

Key breakthroughs include:
- **Coding Excellence**: On the industry-standard SWE-bench (which measures autonomous software engineering skills), Claude 3.5 Sonnet scored 49%, compared to GPT-4o's 38%.
- **Speed & Cost**: It runs at twice the speed of Claude 3 Opus and is priced at a fraction of the cost, making it highly suitable for agentic coding integrations.
- **Artifacts Feature**: A new UI addition on Claude.ai that opens a side panel to render generated code, diagrams (SVG/Mermaid), and interactive mockups in real-time.

Anthropics states that Opus 3.5 is still to come later this year, promising another substantial leap in intelligence for enterprise-grade reasoning.`,
    source: 'Superhuman AI',
    publishedAt: new Date(Date.now() - 3600000 * 4), // 4 hours ago
    aiSummary: `### 💡 Key Takeaway
Anthropic's Claude 3.5 Sonnet outperforms existing LLMs in coding and logical reasoning benchmarks while operating at double the speed of prior models.

### 🔑 Key Insights
- **Agentic Powerhouse**: Scored 49% on SWE-bench, establishing a clear lead in writing and refactoring software code.
- **Interactive UI**: The introduction of "Artifacts" allows users to preview generated interactive code and diagrams directly in the browser.
- **High Efficiency**: 2x faster performance at a reduced cost API footprint compared to Claude 3 Opus.

### 📝 Executive Summary
Claude 3.5 Sonnet is a major release that solidifies Anthropic's leadership in developer tools. It provides a faster, cheaper, and more capable API endpoint for automation, agentic coding workflows, and structural code refactoring.`
  },
  {
    newsletterId: newsletterMap['Morning Brew'],
    title: 'Nvidia briefly becomes the most valuable company in the world',
    summary: 'Riding the wave of generative AI hardware demands, Nvidia overtook Microsoft and Apple with a market cap exceeding $3.3 trillion.',
    content: `It is official: the AI gold rush has a clear king of shovels. Yesterday, chip manufacturer Nvidia surpassed tech titans Microsoft and Apple to become the most valuable publicly traded company in the world.

The milestone was crossed as Nvidia's stock rose to $135.58 per share, driving its total valuation to a staggering $3.33 trillion. Just a year ago, the company had barely crossed the $1 trillion mark.

Nvidia commands over 80% of the market for high-end data center AI chips, such as the H100 and the upcoming Blackwell architecture. Tech giants like Meta, Google, and Amazon continue to purchase tens of billions of dollars worth of these accelerators, fueling Nvidia's jaw-dropping quarterly revenue growth of 262% year-over-year.

While analysts debate if this represents a speculative bubble, Nvidia's hardware dominance and gross margins of over 78% show that its financial performance matches the astronomical stock rise.`,
    source: 'Morning Brew',
    publishedAt: new Date(Date.now() - 3600000 * 6), // 6 hours ago
    aiSummary: `### 💡 Key Takeaway
Nvidia has secured the top spot as the world's most valuable company at a $3.33T valuation, driven by monopolistic control over AI chip supply lines.

### 🔑 Key Insights
- **Market Share Dominance**: Controls more than 80% of the datacenter AI GPU hardware market.
- **Unprecedented Growth**: Revenue surged 262% year-over-year with gross margins reaching 78%.
- **Rapid Acceleration**: Tripled its market valuation from $1T to $3.3T in a single calendar year.

### 📝 Executive Summary
Nvidia's ascent to the top of the global market capitalization rankings underscores the massive capital expenditure flowing into AI infrastructure. Despite bubble concerns, Nvidia's record-breaking cash flow and high profit margins indicate a strong fundamentals-backed hardware monopoly.`
  },
  {
    newsletterId: newsletterMap['The Batch by DeepLearning.ai'],
    title: 'Understanding Low-Rank Adaptation (LoRA) for LLM fine-tuning',
    summary: 'A deep-dive tutorial explaining how LoRA enables fine-tuning massive models on consumer hardware by freezing base weights and introducing small adapter matrices.',
    content: `Fine-tuning large language models (LLMs) used to require clusters of high-end A100 GPUs. Low-Rank Adaptation (LoRA) changed that, making fine-tuning accessible to indie developers and small startups.

Here is how LoRA works:
- **Freezing Base Weights**: Instead of updating all billions of parameters in a neural network, the base weights of the model are frozen.
- **Adapter Matrices**: Two small, low-rank matrices (A and B) are added to the attention layers. Only these adapter weights are updated during training.
- **Mathematical Magic**: By using matrices of rank "r" (typically 8 or 16), the number of parameters to train is reduced by 99%. For example, instead of fine-tuning 7 billion weights, you only train 10 million weights.
- **Zero Latency**: During inference, the adapter weights can be mathematically merged back into the base weights, resulting in zero additional processing latency.

This allows developers to fine-tune Llama 3 on a single local RTX 4090 GPU in a matter of hours, paving the way for hyper-customized vertical AI agents.`,
    source: 'The Batch by DeepLearning.ai',
    publishedAt: new Date(Date.now() - 3600000 * 24), // 1 day ago
    aiSummary: `### 💡 Key Takeaway
LoRA (Low-Rank Adaptation) reduces parameter training requirements by 99%, enabling efficient LLM fine-tuning on consumer-grade hardware without runtime latency.

### 🔑 Key Insights
- **Weight Freeze**: Keeps the pre-trained LLM weights static, preventing catastrophic forgetting and minimizing memory footprints.
- **Low-Rank Adapters**: Adds small, mathematically dense matrices into attention layers to capture task-specific knowledge.
- **Zero Latency Merging**: Adapters can be baked directly into the base weights post-training for zero-overhead deployment.

### 📝 Executive Summary
LoRA has democratized AI optimization by replacing compute-heavy full-parameter training with efficient adapter-based updates. It has enabled small teams to build custom, domain-specific AI models on a single developer workstation.`
  },
  {
    newsletterId: newsletterMap['Hacker News Digest'],
    title: 'Why I still use SQLite in 2026 for production apps',
    summary: 'A developer explains how modern SQLite, combined with Litestream and WAL mode, handles millions of daily operations with sub-millisecond speeds and zero database server management.',
    content: `The tech industry has a tendency to over-engineer. For years, the default stack for any basic web app was React, Node.js, and a cluster of Postgres databases. But for many workloads, SQLite is not only sufficient—it is superior.

Here is why SQLite is viable for production today:
1. **WAL Mode**: Write-Ahead Logging allows concurrent reads and writes, eliminating lock-ups under concurrent web traffic.
2. **Litestream**: Created by Ben Johnson, Litestream streams WAL frames to S3 every second, giving you bulletproof point-in-time recovery without complex replica servers.
3. **Network Latency is Zero**: Since SQLite runs in-process, there are no network hops to fetch data. Queries take microseconds, not milliseconds.
4. **Serverless SQLite**: Systems like Turso are bringing SQLite to the edge, making it possible to distribute read replicas globally.

If your app is read-heavy and fits on a single disk, using SQLite simplifies deployment, reduces costs to near-zero, and runs faster than any network-attached database server.`,
    source: 'Hacker News Digest',
    publishedAt: new Date(Date.now() - 3600000 * 48), // 2 days ago
    aiSummary: `### 💡 Key Takeaway
SQLite, when paired with WAL mode and replication tools like Litestream, is a highly performant and cost-effective database solution for production applications with low network latency.

### 🔑 Key Insights
- **No Network Hops**: In-process execution speeds up query response times to the microsecond level.
- **Replication Made Easy**: Litestream automatically streams database changes to S3-compatible cloud storage for continuous backup.
- **Concurrency Solved**: WAL (Write-Ahead Logging) mode allows multiple readers and a single writer to operate concurrently without locking issues.

### 📝 Executive Summary
SQLite's simplicity, speed, and modern backup tooling make it an excellent choice for read-heavy production websites. It eliminates database server administration overhead and cuts cloud infrastructure bills significantly.`
  },
  {
    newsletterId: newsletterMap['Pragmatic Engineer'],
    title: 'The state of engineering hiring: Tech tests are changing',
    summary: 'A study of 150 tech firms reveals a massive decline in LeetCode-style algorithmic challenges in favor of take-home codebase extensions and system debugging tests.',
    content: `For the last decade, software engineering hiring was dominated by "LeetCode". Candidates spent hundreds of hours memorizing binary search tree inversions and dynamic programming algorithms. Today, engineering organizations are realizing these tests do not predict job performance.

Our recent survey of 150 tech firms shows a distinct shift:
- **Algorithmic Tests Down**: Only 34% of surveyed firms use abstract algorithmic puzzles as their primary screening tool, down from 72% in 2021.
- **Codebase Extensions**: 55% now use "real-world" tests, where a candidate is given a mock GitHub repo and asked to implement a feature or fix a bug in a multi-component codebase.
- **Debugging & PR Reviews**: Firms are introducing practical tests where candidates find performance bottlenecks in existing code or review an intentionally flawed pull request.
- **AI-Assisted Interviews**: Interviews are shifting to check if candidates can effectively pair-program with GitHub Copilot and explain structural architectural choices, rather than writing syntax from scratch.

This is a welcome change for developers who want to showcase practical, engineering craft rather than competitive math puzzles.`,
    source: 'Pragmatic Engineer',
    publishedAt: new Date(Date.now() - 3600000 * 72), // 3 days ago
    aiSummary: `### 💡 Key Takeaway
Technical hiring is shifting away from LeetCode-style algorithmic tests toward practical take-home tasks, codebase extensions, and code review evaluations that mimic daily engineering tasks.

### 🔑 Key Insights
- **Practical Focus**: Over half of engineering teams now evaluate candidates by having them implement real features in existing codebases.
- **AI Integration**: Interviews are adapting to evaluate prompt engineering and AI collaboration skills over raw syntax memorization.
- **Reduced Friction**: This shift helps recruit senior engineers who refuse to do arbitrary algorithmic puzzles.

### 📝 Executive Summary
The decline of LeetCode in developer screening marks a maturity phase in software engineering. By evaluating candidates on codebase comprehension, pull request reviews, and cooperative debugging, companies are hiring developers with stronger real-world software shipping skills.`
  },
  {
    newsletterId: newsletterMap['Finimize'],
    title: 'Interest rates and the startup economy: What happens next?',
    summary: 'An analysis of central bank interest rate policies and how the "higher-for-longer" environment reshapes venture capital funding and startup runways.',
    content: `The era of "free money" is officially over, and the startup ecosystem is adapting to a new economic gravity. With central banks maintaining interest rates at decade highs to combat inflation, venture capital is no longer flowing into unprofitable high-growth ideas.

Here is what the data shows:
- **Capital Discipline**: Venture capital deployments have dropped 50% from their 2021 highs. Investors are demanding path-to-profitability plans over user growth metrics.
- **Runway Extensions**: The average series A startup has doubled its runway targets from 18 months to 36 months, relying on cost cuts, hiring freezes, and AI efficiencies.
- **Valuation Corrections**: Mid-stage startups are raising down-rounds or flat-rounds, accepting lower valuations to secure survival cash.
- **Mergers & Acquisitions**: Undercapitalized startups are increasingly being acquired by cash-rich tech companies, consolidating the SaaS market.

While painful, this correction is weeding out fragile business models and building a stronger, capital-efficient generation of tech companies that focus on actual cash flow from day one.`,
    source: 'Finimize',
    publishedAt: new Date(Date.now() - 3600000 * 96), // 4 days ago
    aiSummary: `### 💡 Key Takeaway
High interest rates have ended the era of cheap capital, forcing startups to pivot from hyper-growth metrics to capital efficiency and path-to-profitability strategies.

### 🔑 Key Insights
- **VC Tightening**: Venture capital deployments are down 50%, with investors prioritizing gross profit over user acquisition figures.
- **Runway Doubling**: Startups are aiming for 3-year runways through aggressive cost optimization and AI integrations.
- **SaaS Consolidation**: Down-rounds and distressed acquisitions are reshaping the software landscape, clearing out weaker companies.

### 📝 Executive Summary
The shift to a higher interest rate environment represents a healthy normalization of financial markets. Startups that prioritize customer revenue, unit economics, and sensible headcounts are outlasting speculative competitors, paving the way for a more sustainable tech ecosystem.`
  }
];

const seedDatabase = async () => {
  try {
    // Connect DB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/pulseai');
    console.log('Connected to database for seeding...');

    // Clear existing data
    await User.deleteMany();
    await Newsletter.deleteMany();
    await Article.deleteMany();
    await Bookmark.deleteMany();
    console.log('Cleared existing collections.');

    // Seed User
    const defaultUser = await User.create({
      username: 'pulse_pioneer',
      email: 'pioneer@pulseai.com'
    });
    console.log(`Default User created: ${defaultUser.username} (${defaultUser._id})`);

    // Seed Newsletters
    const createdNewsletters = await Newsletter.create(newslettersData);
    console.log(`Seeded ${createdNewsletters.length} newsletters.`);

    // Map newsletters by name to easily get their ObjectIds
    const newsletterMap = {};
    createdNewsletters.forEach((newsletter) => {
      newsletterMap[newsletter.name] = newsletter._id;
    });

    // Seed Articles
    const formattedArticles = articlesData(newsletterMap);
    const createdArticles = await Article.create(formattedArticles);
    console.log(`Seeded ${createdArticles.length} articles.`);

    // Create a default bookmark for the user to demonstrate the feature immediately
    await Bookmark.create({
      userId: defaultUser._id,
      articleId: createdArticles[1]._id // bookmark the Claude 3.5 article
    });
    console.log('Seeded a sample bookmark for the default user.');

    console.log('Database Seeding Completed Successfully! 🌱');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
