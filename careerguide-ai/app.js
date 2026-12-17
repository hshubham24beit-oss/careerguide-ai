/* ============================================================
   CareerGuide AI — conversation engine + knowledge base
   Pure JavaScript, no dependencies, no API keys required.
   ============================================================ */

/* ------------------------------------------------------------
   1. KNOWLEDGE BASE
   ------------------------------------------------------------ */

const CAREERS = {
  "Full-Stack Developer": {
    aliases: ["full stack", "fullstack", "full-stack developer", "full stack developer"],
    role: "Builds both the visible part of an application (frontend) and the server/database behind it (backend), then connects them into one working product.",
    skills: ["HTML & CSS", "JavaScript", "A frontend framework such as React", "A backend language such as Node.js, Python or Java", "REST APIs", "SQL and NoSQL databases", "Git", "Authentication basics", "Deployment basics"],
    tools: ["VS Code", "React", "Node.js + Express", "Django / Flask / FastAPI", "PostgreSQL / MongoDB", "Postman", "Git & GitHub", "Docker (basics)", "Vercel / Render"],
    projects: ["Personal portfolio website", "To-do app with login", "Blog or content management system", "Mini e-commerce app with cart and mock payments", "URL shortener with click tracking"],
    progression: "Intern → Junior Full-Stack Developer → Mid-level → Senior → Tech Lead / Engineering Manager / Freelancer.",
    roadmap: {
      beginner: ["Learn HTML semantics and CSS (box model, Flexbox, Grid) by rebuilding a simple page.", "Learn JavaScript fundamentals: variables, functions, arrays, DOM events.", "Learn Git and GitHub: clone, commit, push, pull requests.", "Build and deploy a static portfolio site."],
      intermediate: ["Learn React: components, props, state and hooks.", "Learn a backend framework (Express or FastAPI) and design REST APIs.", "Learn SQL and one NoSQL database; understand basic data modelling.", "Add authentication (password hashing + JWT) and connect frontend to backend."],
      advanced: ["Add TypeScript for safer code.", "Write tests (unit + a few UI tests) and learn debugging tools.", "Use Docker, CI/CD and environment variables properly.", "Learn performance basics, system design fundamentals and cloud monitoring."],
      projects: ["Build a full-stack blog with login, comments and roles.", "Build an e-commerce mini app with product listing, cart and order history.", "Build a dashboard that reads real data from an API and shows charts."],
      interview: ["Explain one project end-to-end: problem, architecture, your contribution, result.", "JavaScript fundamentals: closures, promises, async/await, event loop.", "React hooks, re-renders and state management.", "HTTP methods, status codes and REST API design.", "SQL queries (JOIN, GROUP BY) and basic debugging questions."]
    }
  },

  "Frontend Developer": {
    aliases: ["frontend", "front end", "front-end", "frontend developer", "front end developer"],
    role: "Builds the screens users see and interact with. Focus is on layout, responsiveness, accessibility and smooth interactions.",
    skills: ["HTML", "CSS", "JavaScript", "React / Angular / Vue", "Responsive design", "Accessibility basics", "Browser DevTools", "Git", "Basic UI/UX sense", "Web performance basics"],
    tools: ["VS Code", "React", "Tailwind CSS", "Figma (for reading designs)", "Chrome DevTools", "Vite", "Git & GitHub", "Storybook (optional)"],
    projects: ["Responsive personal portfolio", "Weather app using a public API", "Analytics dashboard UI", "Reusable component library", "A faithful landing page rebuild"],
    progression: "Intern → Junior Frontend Developer → Mid-level → Senior → UI Engineer / Design Engineer / Frontend Architect.",
    roadmap: {
      beginner: ["Learn semantic HTML and forms.", "Master CSS Flexbox and Grid; build responsive layouts.", "Learn JavaScript basics and DOM manipulation.", "Recreate a simple website from a screenshot."],
      intermediate: ["Learn React components, props, state and hooks.", "Fetch and display data from REST APIs; handle loading and errors.", "Use Tailwind CSS or CSS modules; manage forms and validation.", "Practice Git branching and code reviews with a friend."],
      advanced: ["Learn TypeScript and component typing.", "Study accessibility (keyboard navigation, labels, contrast).", "Optimize rendering and bundle size; add basic tests.", "Learn a framework like Next.js and server-side rendering basics."],
      projects: ["Build a responsive e-commerce product page with filters and cart UI.", "Build a dashboard with charts and dark mode.", "Create a small component library (Button, Input, Modal, Table) with docs."],
      interview: ["Explain Flexbox vs Grid with an example.", "JavaScript: closures, event bubbling, promises, async/await.", "React: hooks, keys, controlled inputs, avoiding re-renders.", "How would you make a site accessible?", "A small live coding task: build a component from a description."]
    }
  },

  "Backend Developer": {
    aliases: ["backend", "back end", "back-end", "backend developer", "back end developer"],
    role: "Builds server-side logic, databases and APIs. Handles data, authentication, security and performance behind the scenes.",
    skills: ["One language (Node.js, Python, Java or Go)", "REST / GraphQL API design", "Databases (SQL and NoSQL)", "Authentication & authorization", "Security fundamentals", "Caching basics", "Testing", "Git", "Deployment basics"],
    tools: ["Node.js + Express", "Python + FastAPI / Django", "Java + Spring Boot", "PostgreSQL", "MongoDB", "Redis", "Postman", "Docker", "Git & GitHub"],
    projects: ["REST API for a notes app", "JWT-based login and roles system", "Blog API with comments", "Small e-commerce backend", "Rate-limited URL shortener"],
    progression: "Intern → Junior Backend Developer → Mid-level → Senior → Backend Architect / Tech Lead / Platform Engineer.",
    roadmap: {
      beginner: ["Pick one language (Python or Node.js is friendly for beginners).", "Learn syntax, functions, files and error handling.", "Understand HTTP requests, responses, status codes and JSON.", "Build a small command-line app."],
      intermediate: ["Learn Express or FastAPI and build REST endpoints.", "Learn SQL and PostgreSQL; understand joins and indexes.", "Implement signup/login with password hashing and JWT.", "Add input validation, error handling and Postman tests."],
      advanced: ["Learn ORMs and database migrations.", "Add caching with Redis and background jobs.", "Study OWASP Top 10 security basics.", "Use Docker, CI/CD, automated tests and basic system design."],
      projects: ["Build a blog API with auth, comments and pagination.", "Build an e-commerce backend with products, cart and orders.", "Build a URL shortener with analytics and rate limiting."],
      interview: ["REST vs GraphQL — when to use each.", "HTTP status codes and idempotency.", "SQL joins, indexes and slow-query basics.", "JWT vs sessions; why we hash passwords.", "Design an API for a simple app on the spot."]
    }
  },

  "Data Analyst": {
    aliases: ["data analyst", "data analysis", "business analyst", "analytics"],
    role: "Turns raw data into clear insights using cleaning, analysis, visualization and storytelling so teams can make better decisions.",
    skills: ["Excel / Google Sheets", "SQL", "Python (pandas)", "Data visualization", "Basic statistics", "Dashboarding", "Communication", "Problem framing"],
    tools: ["Excel", "PostgreSQL / MySQL", "Python (pandas, matplotlib)", "Power BI / Tableau / Looker Studio", "Jupyter Notebook", "GitHub"],
    projects: ["Sales performance dashboard", "Survey or feedback analysis", "Exploratory analysis of a public dataset", "Movie or music dataset exploration", "KPI report for a fictional business"],
    progression: "Intern / Analyst → Junior Data Analyst → Mid-level → Senior → Analytics Lead / BI Manager / Data Product role.",
    roadmap: {
      beginner: ["Learn spreadsheet formulas, pivot tables and charts.", "Learn SQL: SELECT, WHERE, GROUP BY, ORDER BY and JOIN.", "Learn basic statistics: mean, median, spread and distributions.", "Start Python basics (variables, lists, functions)."],
      intermediate: ["Use pandas to clean, filter and merge data.", "Learn which chart fits which question; avoid misleading visuals.", "Build one dashboard in Power BI, Tableau or Looker Studio.", "Publish an analysis of a public dataset on GitHub."],
      advanced: ["Advanced SQL: window functions and CTEs.", "Learn A/B testing and experiment basics.", "Practice data storytelling: insight → evidence → recommendation.", "Automate a repeated report and learn basic regression concepts."],
      projects: ["Build a sales dashboard with filters and 3 written insights.", "Analyze a public dataset and answer 3 clear business questions.", "Clean a messy CSV and document every cleaning decision."],
      interview: ["Write SQL queries involving JOIN and GROUP BY.", "How do you handle missing or duplicate data?", "Which chart would you use for this data and why?", "Tell me one insight you found in a dataset.", "Explain a metric or KPI you would track for an app."]
    }
  },

  "Data Scientist": {
    aliases: ["data scientist", "data science", "data scientist role"],
    role: "Uses statistics and machine learning to find patterns, predict outcomes and support decisions with evidence.",
    skills: ["Python", "Statistics & probability", "SQL", "pandas & NumPy", "Machine learning algorithms", "Model evaluation", "Feature engineering", "Communication"],
    tools: ["Python", "Jupyter", "scikit-learn", "pandas / NumPy", "Matplotlib / Seaborn", "SQL", "Kaggle", "Git", "MLflow (basics)"],
    projects: ["House price prediction", "Customer churn prediction", "Customer segmentation", "Sentiment analysis", "Simple recommender system", "A Kaggle learn competition notebook"],
    progression: "Intern → Junior Data Scientist → Mid-level → Senior → ML Engineer / Data Science Lead / Research role.",
    roadmap: {
      beginner: ["Learn Python fundamentals and NumPy basics.", "Study statistics: probability, distributions, sampling and hypothesis testing.", "Learn pandas for loading and cleaning data.", "Make basic plots and practice asking good questions of data."],
      intermediate: ["Learn the scikit-learn workflow: split, fit, predict, evaluate.", "Study supervised learning: linear/logistic regression, trees, random forest.", "Understand train/test split, cross-validation and metrics.", "Practice feature engineering on a real dataset."],
      advanced: ["Learn unsupervised learning (clustering, dimensionality reduction).", "Tune models and handle overfitting; learn gradient boosting basics.", "Study model interpretation (feature importance, SHAP basics).", "Learn experiment tracking and the basics of putting a model behind an API."],
      projects: ["Predict house prices and explain your metrics honestly.", "Build a churn prediction model with a clear business recommendation.", "Segment customers and describe each segment in plain language."],
      interview: ["Explain bias-variance tradeoff and overfitting.", "When do you use precision, recall, F1 or ROC-AUC?", "What is data leakage and how do you avoid it?", "Explain your model to a non-technical person.", "Solve a small SQL + Python data task."]
    }
  },

  "AI/ML Engineer": {
    aliases: ["ai/ml", "ai ml", "ml engineer", "machine learning engineer", "ai engineer", "machine learning", "ml", "ai/ml engineer"],
    role: "Builds and deploys machine learning and AI systems — from training models to serving them reliably inside real products.",
    skills: ["Python", "ML & deep learning fundamentals", "PyTorch or TensorFlow", "Data pipelines", "Model deployment & APIs", "Docker & cloud basics", "MLOps fundamentals", "Linear algebra & calculus basics"],
    tools: ["Python", "PyTorch / TensorFlow", "scikit-learn", "FastAPI", "Hugging Face", "Docker", "Git", "MLflow", "AWS / GCP (basics)"],
    projects: ["Image classifier", "Retrieval-based chatbot (RAG)", "Text summarizer", "Recommendation API", "Model served with FastAPI + Docker"],
    progression: "Intern → Junior ML Engineer → Mid-level → Senior → ML Architect / MLOps Lead / Applied AI Engineer.",
    roadmap: {
      beginner: ["Strengthen Python and basic math (vectors, matrices, derivatives).", "Learn classic ML with scikit-learn before deep learning.", "Understand training vs validation vs test sets.", "Train a simple classifier and measure it properly."],
      intermediate: ["Learn deep learning with PyTorch: tensors, autograd, training loops.", "Understand CNNs, RNNs and the idea behind transformers.", "Use Hugging Face models and try fine-tuning on a small task.", "Build a clean training script with saved artifacts and metrics."],
      advanced: ["Serve a model with FastAPI and package it with Docker.", "Track experiments with MLflow; version your data and models.", "Learn GPU basics, batching and inference optimization.", "Study monitoring, data drift, prompt engineering and RAG patterns."],
      projects: ["Build an image classifier and deploy it behind an API.", "Build a small RAG chatbot over a few documents you own.", "Fine-tune a text model for a narrow task and document results."],
      interview: ["Explain gradient descent in simple terms.", "When would you use a CNN vs a transformer?", "How do you detect and fix overfitting?", "How would you deploy and monitor a model?", "Fine-tuning vs prompt engineering — tradeoffs."]
    }
  },

  "Cybersecurity Analyst": {
    aliases: ["cybersecurity", "cyber security", "security analyst", "cybersecurity analyst", "ethical hacking", "soc analyst"],
    role: "Protects systems and data by monitoring threats, investigating incidents, finding vulnerabilities and improving security practices.",
    skills: ["Networking basics (TCP/IP, DNS, HTTP)", "Linux fundamentals", "Security fundamentals (CIA triad)", "Vulnerability assessment", "Log analysis", "Python or Bash scripting", "Incident response", "OWASP Top 10", "Ethics and documentation"],
    tools: ["Wireshark", "Nmap", "OWASP ZAP / Burp Suite Community", "ELK / Splunk (free options)", "Linux", "Python", "TryHackMe beginner labs"],
    projects: ["Small home lab with Linux and logs", "Vulnerability scan report on a practice app", "Packet capture analysis notes", "Phishing awareness guide for students", "CTF write-ups for labs you actually completed"],
    progression: "Intern → Junior SOC Analyst → Mid-level → Senior → Security Engineer / Penetration Tester / SOC Manager.",
    roadmap: {
      beginner: ["Learn TCP/IP, DNS, HTTP and basic networking.", "Get comfortable with the Linux command line.", "Learn the CIA triad and common threat types.", "Start beginner security labs and take careful notes."],
      intermediate: ["Study the OWASP Top 10 with a safe practice app.", "Learn Nmap and Wireshark basics.", "Practice reading logs in ELK or Splunk free tiers.", "Learn basic Python scripting for security tasks."],
      advanced: ["Practice incident response steps: detect, contain, investigate, recover.", "Learn IAM and cloud security basics.", "Automate simple repetitive tasks with scripts.", "Write clear reports — communication is a big part of the job."],
      projects: ["Set up a small lab and document 3 attacks and 3 defenses.", "Scan a deliberately vulnerable practice app and write a report.", "Analyze a packet capture and explain what happened."],
      interview: ["What is the CIA triad?", "Difference between a vulnerability, a threat and a risk.", "How would you triage a suspicious alert?", "Name common OWASP vulnerabilities and their fixes.", "TCP vs UDP; explain one lab or CTF you genuinely solved."]
    }
  },

  "Cloud Engineer": {
    aliases: ["cloud engineer", "cloud", "cloud computing", "aws engineer", "azure engineer"],
    role: "Deploys and manages applications and infrastructure on cloud platforms, focusing on reliability, scaling, cost and security.",
    skills: ["Linux & shell", "Networking basics", "One cloud platform (AWS / Azure / GCP)", "IAM", "Containers", "Infrastructure as code", "Monitoring", "Scripting", "CI/CD basics"],
    tools: ["AWS Free Tier (or Azure/GCP)", "Docker", "Terraform (basics)", "Linux", "Git & GitHub Actions", "CloudWatch / Grafana", "Kubernetes (basics)"],
    projects: ["Static site hosted on object storage + CDN", "Containerized app deployed to a free tier", "Infrastructure script written with Terraform", "Monitoring dashboard with alerts", "A documented, cost-conscious architecture diagram"],
    progression: "Intern → Junior Cloud Engineer → Mid-level → Senior → Cloud Architect / Platform Engineer / DevOps Lead.",
    roadmap: {
      beginner: ["Learn Linux commands and shell scripting basics.", "Revise networking: IP, DNS, HTTP and ports.", "Pick one cloud free tier and deploy a simple VM and a static site.", "Learn IAM users, roles and the principle of least privilege."],
      intermediate: ["Learn Docker images, volumes and networking.", "Use managed databases and object storage.", "Build CI/CD with GitHub Actions.", "Add monitoring, alerts and basic Terraform."],
      advanced: ["Learn Kubernetes fundamentals (pods, services, deployments).", "Study high availability, autoscaling and backups.", "Practice security hardening and cost optimization.", "Learn disaster recovery planning. Add a certification only if it fits your goal — never claim one you have not earned."],
      projects: ["Deploy a containerized app with a managed database.", "Write Terraform for a small environment and document it.", "Create a monitoring dashboard with at least two useful alerts."],
      interview: ["What is IAM and why does least privilege matter?", "Region vs availability zone.", "Docker container vs virtual machine.", "How would you deploy a simple web app on the cloud?", "What is a load balancer and when would you use one?"]
    }
  },

  "DevOps Engineer": {
    aliases: ["devops", "dev ops", "devops engineer", "site reliability", "sre"],
    role: "Connects development and operations by automating builds, tests and deployments so teams ship software faster and more safely.",
    skills: ["Linux & scripting", "Git workflows", "CI/CD", "Docker", "Kubernetes", "Infrastructure as code", "Monitoring & logging", "Cloud basics", "Collaboration"],
    tools: ["Git & GitHub", "GitHub Actions / Jenkins", "Docker", "Kubernetes", "Terraform", "Prometheus & Grafana", "Linux", "AWS / GCP basics"],
    projects: ["CI/CD pipeline for a sample app", "Dockerized app deployed to a free tier", "Kubernetes manifests for a small service", "Monitoring dashboard with alerts", "Infrastructure defined with Terraform"],
    progression: "Intern → Junior DevOps Engineer → Mid-level → Senior → Platform Engineer / SRE / DevOps Architect.",
    roadmap: {
      beginner: ["Learn Linux commands and basic shell scripting.", "Learn Git branching, merges and pull requests.", "Understand CI vs CD and read a simple pipeline file.", "Practice writing basic YAML."],
      intermediate: ["Build Docker images and use Docker Compose.", "Create GitHub Actions pipelines: test, build, deploy.", "Deploy to a cloud free tier and manage secrets safely.", "Set up Prometheus + Grafana basics and Terraform basics."],
      advanced: ["Learn Kubernetes deployments, services and ingress.", "Use Helm and secrets management.", "Add automated rollbacks and health checks.", "Study observability, SLOs and incident response."],
      projects: ["Automate tests and deployment for a small app.", "Deploy the same app with Docker and then with Kubernetes.", "Build a monitoring dashboard and write a simple runbook."],
      interview: ["CI vs CD — explain the difference.", "Docker container vs virtual machine.", "Explain a pipeline you built and what it automated.", "Kubernetes pod vs node.", "How would you debug a failed deployment?"]
    }
  },

  "Android Developer": {
    aliases: ["android", "android developer", "mobile developer", "mobile app developer", "kotlin"],
    role: "Builds apps for Android phones and tablets, covering UI, local data, APIs, lifecycle and performance.",
    skills: ["Kotlin (or Java)", "Android SDK", "XML layouts or Jetpack Compose", "Activity lifecycle", "Lists (RecyclerView)", "APIs & JSON", "Local storage (SQLite / Room)", "Debugging", "Git", "Material Design basics"],
    tools: ["Android Studio", "Kotlin", "Jetpack Compose", "Gradle", "Android Emulator", "Firebase free tier", "Retrofit", "Room", "Git"],
    projects: ["Notes app with local storage", "Weather app using a public API", "To-do app with reminders", "Recipe app using Firebase", "A simple portfolio app"],
    progression: "Intern → Junior Android Developer → Mid-level → Senior → Mobile Lead / Kotlin Multiplatform / Android Architect.",
    roadmap: {
      beginner: ["Learn Kotlin basics: variables, functions, classes, null safety.", "Install Android Studio and run a Hello World app on an emulator.", "Build layouts in XML or Compose; understand basic views.", "Build a simple counter or calculator app."],
      intermediate: ["Understand the activity lifecycle and navigation.", "Build lists with RecyclerView or LazyColumn.", "Fetch data from an API with Retrofit and parse JSON.", "Store data locally with Room or SQLite."],
      advanced: ["Learn Jetpack Compose more deeply and MVVM architecture.", "Use coroutines and flows for background work.", "Integrate Firebase and add basic tests.", "Study performance, memory and app publishing basics."],
      projects: ["Build a notes app with Room and a clean UI.", "Build a weather app with an API, loading and error states.", "Build a small app using Firebase auth and Firestore."],
      interview: ["Explain the Android activity lifecycle.", "RecyclerView vs ListView.", "What are coroutines and why use them?", "How do you store data locally in Android?", "Walk me through an app you built and one bug you fixed."]
    }
  }
};

const RESOURCE_SETS = {
  general: [
    ["freeCodeCamp", "https://www.freecodecamp.org/"],
    ["MDN Web Docs", "https://developer.mozilla.org/"],
    ["Roadmap.sh", "https://roadmap.sh/"],
    ["CS50 (Harvard) — free intro to CS", "https://cs50.harvard.edu/"],
    ["National Career Service (India)", "https://www.ncs.gov.in/"],
    ["GitHub", "https://github.com/"]
  ],
  web: [
    ["MDN Web Docs (HTML, CSS, JS)", "https://developer.mozilla.org/"],
    ["freeCodeCamp — Web Development", "https://www.freecodecamp.org/learn/"],
    ["JavaScript.info", "https://javascript.info/"],
    ["React — official docs", "https://react.dev/"],
    ["Roadmap: Frontend", "https://roadmap.sh/frontend"],
    ["Roadmap: Backend", "https://roadmap.sh/backend"]
  ],
  data: [
    ["Kaggle Learn (free micro-courses)", "https://www.kaggle.com/learn"],
    ["pandas documentation", "https://pandas.pydata.org/docs/"],
    ["SQLZoo (practice SQL)", "https://sqlzoo.net/"],
    ["Roadmap: Data Analyst", "https://roadmap.sh/data-analyst"],
    ["Power BI docs", "https://learn.microsoft.com/power-bi/"]
  ],
  ml: [
    ["Google Machine Learning Crash Course", "https://developers.google.com/machine-learning/crash-course"],
    ["scikit-learn documentation", "https://scikit-learn.org/stable/"],
    ["fast.ai (free course)", "https://course.fast.ai/"],
    ["Hugging Face LLM Course", "https://huggingface.co/learn/llm-course"],
    ["Kaggle datasets & competitions", "https://www.kaggle.com/"],
    ["Roadmap: AI Engineer", "https://roadmap.sh/ai-engineer"]
  ],
  cyber: [
    ["TryHackMe (beginner paths)", "https://tryhackme.com/"],
    ["OWASP Top 10", "https://owasp.org/www-project-top-ten/"],
    ["Wireshark docs", "https://www.wireshark.org/docs/"],
    ["Roadmap: Cybersecurity", "https://roadmap.sh/cyber-security"]
  ],
  cloud: [
    ["AWS Free Tier", "https://aws.amazon.com/free/"],
    ["Docker Docs", "https://docs.docker.com/"],
    ["Kubernetes Docs", "https://kubernetes.io/docs/home/"],
    ["Terraform Docs", "https://developer.hashicorp.com/terraform/docs"],
    ["GitHub Actions Docs", "https://docs.github.com/actions"],
    ["Roadmap: DevOps", "https://roadmap.sh/devops"]
  ],
  android: [
    ["Android Developers (official)", "https://developer.android.com/"],
    ["Kotlin docs", "https://kotlinlang.org/docs/home.html"],
    ["Android codelabs", "https://developer.android.com/codelabs"],
    ["Roadmap: Android", "https://roadmap.sh/android"]
  ],
  interview: [
    ["LeetCode", "https://leetcode.com/"],
    ["HackerRank", "https://www.hackerrank.com/"],
    ["GeeksforGeeks", "https://www.geeksforgeeks.org/"],
    ["freeCodeCamp interview prep", "https://www.freecodecamp.org/news/tag/interview/"]
  ]
};

const WELCOME = `Hello! Welcome to CareerGuide AI.

I'm here to help you make better career decisions and prepare for your professional journey.

I can help you with:
1. Explore career opportunities
2. Build a technical skill roadmap
3. Find learning resources
4. Prepare for interviews
5. Improve your resume
6. Get personalized career suggestions

What would you like help with today?`;

const FALLBACK = `I'm sorry, I couldn't understand your question.

I can help you with:
- Career guidance
- Technical skill roadmaps
- Learning resources
- Interview preparation
- Resume improvement

Could you please rephrase your question?`;

const MENU_SUGGESTIONS = [
  "Explore careers", "Build a skill roadmap", "Show learning resources",
  "Help me prepare for interviews", "Help me with my resume", "Suggest a career for me"
];

const INTEREST_MAP = {
  "Full-Stack Developer": ["web", "website", "application", "frontend", "backend", "full stack", "react", "javascript", "app"],
  "Frontend Developer": ["frontend", "front end", "ui", "design", "web page", "css", "react", "visual", "creative"],
  "Backend Developer": ["backend", "server", "api", "database", "python", "java", "node", "logic", "system"],
  "Data Analyst": ["data", "excel", "sql", "dashboard", "analytics", "visualization", "report", "business"],
  "Data Scientist": ["data", "python", "statistics", "prediction", "analysis", "research", "model", "math"],
  "AI/ML Engineer": ["ai", "ml", "machine learning", "deep learning", "model", "neural", "python", "generative", "llm"],
  "Cybersecurity Analyst": ["security", "cyber", "hacking", "network", "ethical", "threat", "protect", "linux"],
  "Cloud Engineer": ["cloud", "aws", "azure", "infrastructure", "linux", "server", "hosting", "gcp"],
  "DevOps Engineer": ["devops", "ci/cd", "docker", "kubernetes", "automation", "linux", "cloud", "pipeline", "deploy"],
  "Android Developer": ["android", "mobile", "app", "kotlin", "java", "phone", "mobile app"]
};

/* ------------------------------------------------------------
   2. STATE
   ------------------------------------------------------------ */

let state = {
  pending: null,        // active multi-step flow
  profile: { education: "", branch: "", skills: "", interests: "", goals: "" },
  lastCareer: null,
  lastIntent: null
};

const $ = (sel) => document.querySelector(sel);
const messagesEl = $("#messages");
const inputEl = $("#userInput");
const STORAGE_KEY = "careerguide-ai-history-v1";
let history = [];

/* ------------------------------------------------------------
   3. UTILITIES
   ------------------------------------------------------------ */

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function formatText(raw) {
  let t = escapeHtml(raw);
  t = t.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    (_, label, url) => `<a href="${url}" target="_blank" rel="noopener">${label}</a>`);
  t = t.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  t = t.replace(/`([^`]+)`/g, "<code>$1</code>");

  const lines = t.split("\n");
  let html = "", listType = null;
  const closeList = () => {
    if (listType) { html += `</${listType}>`; listType = null; }
  };

  for (const line of lines) {
    if (line.startsWith("## ")) {
      closeList();
      html += `<p class="section-title">${line.slice(3)}</p>`;
    } else if (/^- /.test(line)) {
      if (listType === "ol") closeList();
      if (listType !== "ul") { html += "<ul>"; listType = "ul"; }
      html += `<li>${line.slice(2)}</li>`;
    } else if (/^\d+\. /.test(line)) {
      if (listType === "ul") closeList();
      if (listType !== "ol") { html += "<ol>"; listType = "ol"; }
      html += `<li>${line.replace(/^\d+\. /, "")}</li>`;
    } else {
      closeList();
      if (line.trim() !== "") html += `<p>${line}</p>`;
    }
  }
  closeList();
  return html;
}

function detectCareer(text) {
  let best = null, bestLen = 0;
  for (const [name, data] of Object.entries(CAREERS)) {
    const terms = [name.toLowerCase(), ...data.aliases];
    for (const term of terms) {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      // Word boundaries stop short aliases like "ml" from matching inside "html".
      const re = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i");
      if (re.test(text) && term.length > bestLen) {
        best = name; bestLen = term.length;
      }
    }
  }
  return best;
}

function has(text, words) {
  const lower = text.toLowerCase();
  return words.some((w) => lower.includes(w));
}

function hasWord(text, words) {
  const lower = text.toLowerCase();
  return words.some((w) => new RegExp(`(^|[^a-z0-9])${w}([^a-z0-9]|$)`).test(lower));
}

function bullets(items) {
  return items.map((x) => `- ${x}`).join("\n");
}

function resourceLines(items) {
  return items.map(([label, url]) => `- [${label}](${url})`).join("\n");
}

function section(title, content) {
  return `## ${title}\n${content}`;
}

/* ------------------------------------------------------------
   4. RESPONSE BUILDERS
   ------------------------------------------------------------ */

function careerDetail(name) {
  const c = CAREERS[name];
  const text = [
    `Here's an overview of the **${name}** role.`,
    "",
    section("What the role involves", c.role),
    section("Key skills to build", bullets(c.skills)),
    section("Tools & technologies", bullets(c.tools)),
    section("Good beginner projects", bullets(c.projects)),
    section("Career progression", c.progression)
  ].join("\n");
  return {
    text,
    suggestions: [`Skill roadmap for ${name}`, `Projects for ${name}`, `Interview prep for ${name}`, "Show learning resources"]
  };
}

function roadmapFor(name) {
  const c = CAREERS[name];
  const r = c.roadmap;
  state.lastCareer = name;
  const text = [
    `Here is a beginner-friendly skill roadmap for **${name}**. Move step by step — you don't need to learn everything at once.`,
    "",
    section("1. Beginner level", bullets(r.beginner)),
    section("2. Intermediate level", bullets(r.intermediate)),
    section("3. Advanced level", bullets(r.advanced)),
    section("4. Practice projects", bullets(r.projects)),
    section("5. Interview preparation", bullets(r.interview))
  ].join("\n");
  return {
    text,
    suggestions: [`Six-month study plan for ${name}`, `Projects for ${name}`, "Show learning resources"]
  };
}

function sixMonthPlan(name) {
  const c = CAREERS[name];
  const r = c.roadmap;
  const text = [
    `Here's a practical **six-month plan** for ${name}. Adjust the pace to your college schedule.`,
    "",
    section("Month 1–2: Foundations", bullets([
      r.beginner[0] || "Core fundamentals", r.beginner[1] || "Basic programming",
      r.beginner[2] || "Version control with Git", "Study 5–7 hours a week and keep short notes"
    ])),
    section("Month 3–4: Core skills", bullets([
      r.intermediate[0] || "Core framework", r.intermediate[1] || "Core concept",
      r.intermediate[2] || "Databases / data handling", "Build one small project alongside the course"
    ])),
    section("Month 5: Projects", bullets([
      r.projects[0] || "Build a first complete project", r.projects[1] || "Build a second project with an API",
      "Put both on GitHub with a clear README"
    ])),
    section("Month 6: Interview readiness", bullets([
      r.interview[0] || "Review projects and fundamentals", r.interview[1] || "Practice core questions",
      "Revise one topic daily and do a mock interview with a peer"
    ])),
    "Consistency matters more than speed. Revise weekly and build as you learn."
  ].join("\n");
  return { text, suggestions: [`Skill roadmap for ${name}`, "Interview prep", "Show learning resources"] };
}

function exploreCareers() {
  const names = Object.keys(CAREERS);
  const text = [
    "Here are the career paths I can guide you through:",
    "",
    names.map((n, i) => `${i + 1}. ${n}`).join("\n"),
    "",
    "Tell me a role name to see what it involves, the skills needed, tools, projects and progression."
  ].join("\n");
  return {
    text,
    suggestions: ["Frontend Developer", "Data Analyst", "AI/ML Engineer", "Cybersecurity Analyst", "Suggest a career for me"]
  };
}

function resourcesFor(text) {
  let set = "general", label = "useful learning resources";
  if (has(text, ["frontend", "front end", "html", "css", "javascript", "react", "web develop"])) { set = "web"; label = "web development resources"; }
  else if (has(text, ["backend", "api", "node", "python", "database"])) { set = "web"; label = "backend development resources"; }
  else if (has(text, ["data analyst", "excel", "sql", "dashboard", "power bi", "tableau"])) { set = "data"; label = "data analysis resources"; }
  else if (has(text, ["data scientist", "machine learning", " ai", "ml", "deep learning", "kaggle"])) { set = "ml"; label = "data science / AI resources"; }
  else if (has(text, ["cyber", "security", "ethical hacking", "network"])) { set = "cyber"; label = "cybersecurity resources"; }
  else if (has(text, ["cloud", "devops", "docker", "kubernetes", "aws", "terraform"])) { set = "cloud"; label = "cloud & DevOps resources"; }
  else if (has(text, ["android", "mobile", "kotlin"])) { set = "android"; label = "Android development resources"; }
  else if (has(text, ["interview", "coding practice", "placement"])) { set = "interview"; label = "interview practice resources"; }

  const career = detectCareer(text);
  if (career && set === "general") {
    if (["Full-Stack Developer", "Frontend Developer", "Backend Developer"].includes(career)) set = "web";
    else if (career === "Data Analyst") set = "data";
    else if (["Data Scientist", "AI/ML Engineer"].includes(career)) set = "ml";
    else if (career === "Cybersecurity Analyst") set = "cyber";
    else if (["Cloud Engineer", "DevOps Engineer"].includes(career)) set = "cloud";
    else if (career === "Android Developer") set = "android";
  }

  const textOut = [
    `Here are some free, reliable **${label}**:`,
    "",
    resourceLines(RESOURCE_SETS[set]),
    "",
    "Tip: pick one resource and finish it — jumping between too many courses slows progress. Official documentation is always a good final reference.",
    "",
    "You can also browse the [National Career Service](https://www.ncs.gov.in/) for career information and opportunities."
  ].join("\n");
  return { text: textOut, suggestions: ["Skill roadmap", "Interview prep", "Explore careers"] };
}

function interviewPrep(text) {
  const career = detectCareer(text) || state.lastCareer;
  const round = has(text, ["hr", "behavioral", "behavioral", "tell me about yourself"])
    ? "hr"
    : has(text, ["coding", "dsa", "algorithm", "problem solving"])
      ? "coding"
      : has(text, ["internship", "intern"])
        ? "internship"
        : "general";

  if (round === "hr") {
    return {
      text: [
        "Here's how to prepare for an **HR / behavioral round**:",
        "",
        "## STAR method",
        "- **S**ituation: set the scene briefly.",
        "- **T**ask: what was your responsibility?",
        "- **A**ction: what exactly did you do?",
        "- **R**esult: what changed? Use real numbers only if you have them.",
        "",
        "## Common questions to practise",
        "- Tell me about yourself (60–90 seconds: education → skills → one project → why this role).",
        "- Why this career / company?",
        "- Your strengths and one area you're improving.",
        "- A conflict or difficult team situation and how you handled it.",
        "- Where do you see yourself in a year?",
        "",
        "Be honest: never claim experience, internships or certifications you don't have. Prepare 4–5 real stories from projects, coursework or volunteer work."
      ].join("\n"),
      suggestions: ["Technical interview prep", "Coding round prep", "Resume guidance"]
    };
  }

  if (round === "coding") {
    return {
      text: [
        "Here's a simple plan for the **coding round**:",
        "",
        section("What to practise", bullets([
          "Arrays, strings, hash maps and basic sorting — these appear often in beginner rounds.",
          "Two pointers, sliding window and simple recursion once basics are comfortable.",
          "Explain your approach out loud before coding; then test with edge cases.",
          "Practise on paper or a blank editor to build confidence."
        ])),
        section("Suggested routine", bullets([
          "Solve 2 easy problems a day and write the approach in your own words.",
          "Revisit a problem after 3 days without looking at the solution.",
          "Time yourself: 20–30 minutes per easy problem."
        ])),
        section("Free practice", resourceLines(RESOURCE_SETS.interview)),
        "Start with easy problems. Consistency beats difficulty when you're beginning."
      ].join("\n"),
      suggestions: ["Technical interview prep", "HR interview prep", "Show learning resources"]
    };
  }

  if (career) {
    const r = CAREERS[career].roadmap.interview;
    state.lastCareer = career;
    return {
      text: [
        `Here are the **technical interview focus areas** for ${career}:`,
        "",
        bullets(r),
        "",
        "## How to answer",
        "- Start with a one-line answer, then add detail only if asked.",
        "- Use a real example from a project or assignment you actually did.",
        "- If you don't know something, say so and explain how you would find out.",
        "",
        "Want a mock question? Tell me a topic and I'll ask you one question at a time."
      ].join("\n"),
      suggestions: [`Mock question for ${career}`, "HR interview prep", "Coding round prep", "Skill roadmap"]
    };
  }

  return {
    text: [
      "I can help you prepare for all common placement rounds. Choose one:",
      "",
      "- **Technical interview** — concepts from your target role.",
      "- **Coding round** — problem-solving practice.",
      "- **HR interview** — communication and behavioral questions.",
      "- **Internship interviews** — usually lighter, fundamentals + one project.",
      "",
      "Tip: tell me your target role (for example, \"technical interview for frontend developer\") and I'll tailor the questions."
    ].join("\n"),
    suggestions: ["Interview prep for Frontend Developer", "Interview prep for Data Analyst", "Coding round prep", "HR interview prep"]
  };
}

function mockQuestion(text) {
  const career = detectCareer(text) || state.lastCareer;
  if (!career) return { text: "Which role should I ask a mock question for? For example: \"Mock question for Data Analyst\".", suggestions: ["Frontend Developer", "Data Analyst", "Backend Developer"] };
  const q = CAREERS[career].roadmap.interview[0];
  return {
    text: `Here's a practice question for **${career}**:\n\n**${q}**\n\nTake your time, then type your answer. I'll give you a simple checklist to self-evaluate — I won't mark you or claim an official score.`,
    suggestions: ["Give me a checklist", "Another question", "Interview prep"]
  };
}

function resumeGuidance(text) {
  const pasted = text.length > 180 || has(text, ["@gmail", "@yahoo", "@outlook", "curriculum vitae"]);
  if (pasted) return resumeReview(text);

  if (has(text, ["structure", "format", "layout", "one page", "length"])) {
    return {
      text: [
        "A clean **resume structure** for students:",
        "",
        "1. **Header** — name, phone, professional email, LinkedIn/GitHub links, city.",
        "2. **Summary** — 2–3 lines: your year/branch, core skills and target role. No vague objectives.",
        "3. **Technical Skills** — grouped: Languages, Frameworks, Tools, Databases.",
        "4. **Projects** — 2–4 projects with what you built, tech used and a real outcome.",
        "5. **Internship / Experience** — title, organization, dates, 2–4 concrete contributions.",
        "6. **Education** — degree, branch, college, year, percentage/CGPA if you choose to include it.",
        "7. **Achievements / Extracurriculars** — only genuine items.",
        "",
        "For most students, **one page** is enough. Keep reverse-chronological order and consistent formatting."
      ].join("\n"),
      suggestions: ["Technical skills section", "Project descriptions", "ATS tips", "Common resume mistakes"]
    };
  }
  if (has(text, ["skill section", "technical skills", "skills section"])) {
    return {
      text: [
        "How to write a strong **Technical Skills** section:",
        "",
        "- Group skills: **Languages** (Python, JavaScript), **Frameworks** (React, Django), **Tools** (Git, Docker), **Databases** (PostgreSQL).",
        "- List only what you can actually discuss in an interview.",
        "- Match the job description's keywords honestly — don't add tools you haven't used.",
        "- Keep it scannable: short lines, no long paragraphs, no skill rating bars.",
        "",
        "Example:\n- Languages: Python, JavaScript, SQL\n- Frameworks: React, FastAPI\n- Tools: Git, VS Code, Postman\n- Databases: PostgreSQL, MongoDB"
      ].join("\n"),
      suggestions: ["Project descriptions", "Resume structure", "ATS tips"]
    };
  }
  if (has(text, ["project description", "projects section", "project"])) {
    return {
      text: [
        "Describe each project in **3 short bullet points**:",
        "",
        "- **What you built** — one clear sentence.",
        "- **How you built it** — key technologies and your specific contribution.",
        "- **Result** — a real outcome. Use numbers only if you actually measured them.",
        "",
        "Weak: \"Made a website using React.\"\nBetter: \"Built a responsive course-tracking app with React and a REST API; added login and filtering, and deployed it on Vercel.\"",
        "",
        "Add a GitHub link and a live demo link if they exist. Never describe a project that isn't yours."
      ].join("\n"),
      suggestions: ["Technical skills section", "Resume structure", "ATS tips"]
    };
  }
  if (has(text, ["internship", "experience", "work experience"])) {
    return {
      text: [
        "For **internship & experience** entries, use:",
        "",
        "- Role title — Organization — Month Year to Month Year.",
        "- 2–4 bullets starting with action verbs: built, analysed, designed, tested, documented, improved.",
        "- Show your own contribution, not just what the team did.",
        "- Include real tools and outcomes. If you don't have numbers, describe the deliverable instead of inventing figures.",
        "",
        "No internship yet? That's fine — a well-documented academic project or volunteer work can fill this section."
      ].join("\n"),
      suggestions: ["Project descriptions", "Resume structure", "Common resume mistakes"]
    };
  }
  if (has(text, ["ats", "keyword", "parser", "applicant tracking"])) {
    return {
      text: [
        "**ATS-friendly formatting** tips:",
        "",
        "- Use a single column and standard headings: Experience, Projects, Skills, Education.",
        "- Avoid tables, text boxes, icons and columns — parsers often misread them.",
        "- Use a common font (Arial, Calibri) and plain black text on white.",
        "- Mirror wording from the job description **only where it is true for you**.",
        "- Spell out acronyms once: \"Machine Learning (ML)\".",
        "- Save as `.docx` or a text-based PDF, and name the file clearly.",
        "",
        "ATS systems scan for keywords — relevance and honesty both matter."
      ].join("\n"),
      suggestions: ["Common resume mistakes", "Technical skills section", "Resume structure"]
    };
  }
  if (has(text, ["mistake", "avoid", "common"])) {
    return {
      text: [
        "**Common student resume mistakes**:",
        "",
        "- Inventing skills, internships, certifications or percentages.",
        "- A long summary full of adjectives instead of specifics.",
        "- Listing every language you've ever touched at the same level.",
        "- Project descriptions that only name the technology, not your work.",
        "- Poor grammar, inconsistent dates or an unprofessional email address.",
        "- Fancy layouts that break ATS parsing.",
        "- Sending the same generic resume to every role.",
        "",
        "Fix the top two that apply to you first — that usually improves a resume more than adding another section."
      ].join("\n"),
      suggestions: ["ATS tips", "Resume structure", "Project descriptions"]
    };
  }

  return {
    text: [
      "I can help with several parts of your resume. Choose one:",
      "",
      "- **Structure** — what sections to include and in what order.",
      "- **Technical skills section** — how to list tools honestly.",
      "- **Project descriptions** — how to write strong bullets.",
      "- **Internship / experience** — how to show your contribution.",
      "- **ATS tips** — formatting that parses cleanly.",
      "- **Common mistakes** — what to avoid.",
      "",
      "You can also paste your resume text here and I'll point out what's clear and what could be improved. I'll only work with what you actually share — I won't invent details."
    ].join("\n"),
    suggestions: ["Resume structure", "Technical skills section", "Project descriptions", "ATS tips", "Common resume mistakes"]
  };
}

function resumeReview(text) {
  const lower = text.toLowerCase();
  const checks = [
    ["Contact details", has(text, ["@"]) && /\d{7,}/.test(text)],
    ["A summary or objective", has(lower, ["summary", "objective", "profile"])],
    ["Technical skills section", has(lower, ["skill", "technolog", "tools", "languages"])],
    ["Projects section", has(lower, ["project"])],
    ["Education section", has(lower, ["education", "university", "college", "b.tech", "btech", "b.sc", "degree"])],
    ["Experience or internship section", has(lower, ["intern", "experience", "employment"])],
    ["Action verbs", has(lower, ["built", "developed", "designed", "created", "implemented", "analysed", "analyzed", "led", "improved", "tested"])],
    ["Measured outcomes", /\d+\s?%|\$\d+|\d+\s+(users|students|clients|records|orders)/.test(lower)]
  ];
  const good = checks.filter(([, ok]) => ok).map(([name]) => name);
  const improve = checks.filter(([, ok]) => !ok).map(([name]) => name);

  const textOut = [
    "Here's a **quick review of the resume text you shared**. This is based only on what you pasted — it is not a full professional review and I haven't added or guessed any details.",
    "",
    section("What's already working", good.length ? bullets(good) : "- You shared your resume text — that's the first step. Let's strengthen the basics."),
    section("What to improve", improve.length ? bullets(improve.map((x) => `Add or strengthen: ${x.toLowerCase()}.`)) : "- The main sections are present. Next, tighten wording and tailor it to each job."),
    "",
    "## Next steps",
    "- Keep it to one page with single-column formatting for ATS.",
    "- Rewrite 2–3 project bullets with action verbs and real outcomes.",
    "- Match keywords from the job description only where they are true for you.",
    "",
    "Want help with a specific section? Tell me which one."
  ].join("\n");
  return { text: textOut, suggestions: ["Resume structure", "Project descriptions", "ATS tips"] };
}

function personalizedResult() {
  const p = state.profile;
  const combined = `${p.branch} ${p.skills} ${p.interests} ${p.goals} ${p.education}`.toLowerCase();
  const scores = {};
  for (const [career, words] of Object.entries(INTEREST_MAP)) {
    scores[career] = words.reduce((acc, w) => acc + (combined.includes(w) ? 1 : 0), 0);
  }
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const top = ranked.slice(0, 3);
  const matched = (career) => INTEREST_MAP[career].filter((w) => combined.includes(w)).slice(0, 3);

  let text;
  if (top[0][1] === 0) {
    text = [
      "Thanks! Based on what you shared, I don't have enough specific signals to rank roles confidently, so I won't guess.",
      "",
      "Here's a sensible starting point:",
      "- Explore the 10 roles and note which daily tasks sound interesting to you.",
      "- Pick one, follow its skill roadmap for 4 weeks, then build a small project.",
      "- Revisit your choice after you've tried it — interests usually become clearer through doing.",
      "",
      "This is guidance based on your answers, not a formal aptitude test, and it doesn't guarantee a job."
    ].join("\n");
  } else {
    text = [
      "Thanks — here's what I suggest based on what you told me.",
      "",
      section("Your suggested paths", top.map(([career, score], i) =>
        `${i + 1}. **${career}** — connects with ${matched(career).join(", ") || "your stated interests"}${score > 0 ? "." : "."}`
      ).join("\n")),
      section("Suggested next steps", bullets([
        `Read the overview for ${top[0][0]} and see if the daily work appeals to you.`,
        `Follow the beginner level of the ${top[0][0]} roadmap for the first month.`,
        "Build one small project and put it on GitHub with a short README.",
        "Talk to a senior or alumni in that role and ask what they actually do."
      ])),
      "This is a practical suggestion based on your answers — not a scientifically validated aptitude test, and it doesn't guarantee employment."
    ].join("\n");
  }

  state.pending = null;
  return {
    text,
    suggestions: [`Skill roadmap for ${top[0][0]}`, "Explore careers", "Show learning resources", "Interview prep"]
  };
}

/* ------------------------------------------------------------
   5. CONVERSATION ENGINE
   ------------------------------------------------------------ */

function getResponse(text) {
  const raw = text.trim();
  const lower = raw.toLowerCase();

  // Cancel / reset from any flow
  if (has(raw, ["cancel", "start over", "menu", "never mind", "forget"])) {
    state.pending = null;
    return { text: "No problem — we'll start fresh. What would you like to explore?", suggestions: MENU_SUGGESTIONS };
  }

  // Active multi-step flows
  if (state.pending === "roadmap-career") {
    const career = detectCareer(raw);
    if (career) return roadmapFor(career);
    state.pending = null;
    return { text: "Please name one role from the list, for example \"Frontend Developer\" or \"Data Analyst\".", suggestions: ["Frontend Developer", "Data Analyst", "Android Developer"] };
  }

  if (state.pending && state.pending.startsWith("p-")) {
    const field = state.pending.slice(2);
    state.profile[field] = raw;
    const flow = [
      ["education", "p-branch", "Got it. What is your branch or specialization? (for example, Computer Science, ECE, Commerce)"],
      ["branch", "p-skills", "Thanks. What technical skills do you already have, even basic ones? (for example, HTML, Python, Excel)"],
      ["skills", "p-interests", "Good. What topics or activities interest you most? (for example, building websites, data, design, security)"],
      ["interests", "p-goals", "Almost done. What is your main goal right now? (for example, internship, placement, higher studies, freelance)"]
    ];
    const next = flow.find(([f]) => f === field);
    if (next) {
      state.pending = next[1];
      return { text: next[2], suggestions: ["Not sure", "Menu"] };
    }
    return personalizedResult();
  }

  if (state.pending === "mock-answer") {
    if (has(raw, ["another question", "next question"])) return mockQuestion(raw);
    state.pending = null;
    const career = state.lastCareer || "your target role";
    return {
      text: [
        "Good — here's a simple **self-checklist** for your answer:",
        "",
        "- Did you answer the actual question directly?",
        "- Did you define any technical term you used?",
        "- Did you give a real example from something you built or studied?",
        "- Did you mention tradeoffs or why you chose one approach?",
        "- Was it clear and reasonably concise?",
        "",
        `Keep practising ${career} fundamentals and try answering again in your own words. I can give you another question whenever you're ready.`
      ].join("\n"),
      suggestions: ["Another question", "Interview prep", "Skill roadmap"]
    };
  }

  // Greetings & meta
  if (has(raw, ["thanks", "thank you", "thx"]) && raw.length < 40) {
    return { text: "You're welcome! I'm glad this helped. Come back anytime you want to plan the next step.", suggestions: MENU_SUGGESTIONS };
  }

  if (/^(hi|hello|hey|hii|yo|namaste|good morning|good evening|good afternoon)\b/.test(lower) || has(raw, ["who are you", "what are you"])) {
    return { text: WELCOME, suggestions: MENU_SUGGESTIONS };
  }

  if (has(raw, ["what can you do", "your capabilities", "options", "help me with", "show menu", "what can you help"])) {
    return { text: WELCOME, suggestions: MENU_SUGGESTIONS };
  }

  // Six-month plan (check before generic roadmap)
  if (has(raw, ["six month", "6 month", "six-month", "6-month", "next six months"])) {
    const career = detectCareer(raw) || state.lastCareer;
    if (career) return sixMonthPlan(career);
    state.pending = "roadmap-career";
    return { text: "Which career should I build the six-month plan for?", suggestions: Object.keys(CAREERS).slice(0, 6) };
  }

  // Personalized suggestions
  if (has(raw, ["suggest a career", "suggest career", "career suggestion", "which career", "what career", "help me choose", "not sure which", "confused about career", "recommend a career", "suitable career", "right career for me", "career guidance for me"])) {
    state.pending = "p-education";
    state.profile = { education: "", branch: "", skills: "", interests: "", goals: "" };
    return {
      text: [
        "I'd be happy to suggest a direction. I'll ask 5 short questions — answer in your own words.",
        "",
        "**Question 1 of 5:** What is your current education? (for example, 2nd-year B.Tech, B.Sc final year, diploma, recent graduate)"
      ].join("\n"),
      suggestions: ["I'm a final year student", "I recently graduated"]
    };
  }

  // Roadmap
  if (has(raw, ["roadmap", "learning path", "learning plan", "skill path", "step by step", "how to become", "how do i become", "how to learn", "skills required", "skill roadmap"])) {
    const career = detectCareer(raw) || state.lastCareer;
    if (career) return roadmapFor(career);
    state.pending = "roadmap-career";
    return { text: "Which career do you want a roadmap for? Pick one below or type a role name.", suggestions: Object.keys(CAREERS).slice(0, 8) };
  }

  // Mock question
  if (has(raw, ["mock question", "ask me a question", "quiz me", "give me a question"])) {
    state.pending = "mock-answer";
    return mockQuestion(raw);
  }

  // Interview prep
  if (has(raw, ["interview", "placement", "coding round", "hr round", "mock interview", "prepare for placement"])) {
    return interviewPrep(raw);
  }

  // Resume
  if (hasWord(raw, ["resume", "cv", "ats"]) || has(raw, ["curriculum vitae", "cover letter"])) {
    return resumeGuidance(raw);
  }

  // Resources
  if (has(raw, ["resource", "where to learn", "free course", "good website", "any link", "tutorial", "learning material", "books", "course"])) {
    return resourcesFor(raw);
  }

  // Explore careers
  if (has(raw, ["explore career", "career option", "list of career", "different career", "all career", "career path", "types of career", "available career", "show careers"])) {
    return exploreCareers();
  }

  // Projects for a role
  if (has(raw, ["project", "projects"]) && detectCareer(raw)) {
    const career = detectCareer(raw);
    state.lastCareer = career;
    return {
      text: [`Here are good **practice projects for ${career}**:`, "", bullets(CAREERS[career].projects), "", "Start with one small project, finish it, and write a clear README explaining what you learned."].join("\n"),
      suggestions: [`Skill roadmap for ${career}`, `Interview prep for ${career}`, "Show learning resources"]
    };
  }

  // Projects with no named role
  if (has(raw, ["project", "projects"])) {
    return { text: "Which role are the projects for? Tell me the role and I'll suggest a few you can actually build.", suggestions: ["Frontend Developer", "Data Analyst", "Android Developer", "DevOps Engineer"] };
  }

  // Career overview
  const career = detectCareer(raw);
  if (career) return careerDetail(career);

  // "Not sure" inside personalization quick replies
  if (has(raw, ["not sure", "no idea", "don't know", "idk"])) {
    return { text: "That's completely okay. You can type a rough answer like \"I know a little HTML\" or \"I like working with data\" — even a guess helps. Or say **menu** to see other options.", suggestions: ["Menu", "Explore careers"] };
  }

  return { text: FALLBACK, suggestions: MENU_SUGGESTIONS };
}

/* ------------------------------------------------------------
   6. UI RENDERING
   ------------------------------------------------------------ */

function addMessage(role, text, suggestions = [], animate = true) {
  const wrap = document.createElement("div");
  wrap.className = `msg ${role}` + (animate ? "" : " no-anim");
  const avatar = document.createElement("div");
  avatar.className = "msg-avatar";
  avatar.textContent = role === "user" ? "You" : "🤖";
  const content = document.createElement("div");
  content.className = "bubble";
  content.innerHTML = role === "user" ? `<p>${escapeHtml(text).replace(/\n/g, "<br>")}</p>` : formatText(text);

  if (suggestions.length) {
    const chips = document.createElement("div");
    chips.className = "chips";
    suggestions.forEach((s, i) => {
      const chip = document.createElement("button");
      chip.className = "chip" + (i === 0 ? " accent" : "");
      chip.textContent = s;
      chip.setAttribute("data-send", s);
      chips.appendChild(chip);
    });
    content.appendChild(chips);
  }

  wrap.appendChild(avatar);
  wrap.appendChild(content);
  messagesEl.appendChild(wrap);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function showTyping() {
  const wrap = document.createElement("div");
  wrap.className = "msg bot typing";
  wrap.id = "typingIndicator";
  wrap.innerHTML = '<div class="msg-avatar">🤖</div><div class="bubble"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>';
  messagesEl.appendChild(wrap);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function hideTyping() {
  const el = document.getElementById("typingIndicator");
  if (el) el.remove();
}

function saveHistory() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(history)); } catch (e) { /* storage optional */ }
}

function sendMessage(text) {
  const value = (text || inputEl.value).trim();
  if (!value) return;
  inputEl.value = "";
  inputEl.style.height = "auto";

  addMessage("user", value);
  history.push({ role: "user", text: value, suggestions: [] });
  saveHistory();

  showTyping();
  const { text: reply, suggestions } = getResponse(value);
  window.setTimeout(() => {
    hideTyping();
    addMessage("bot", reply, suggestions);
    history.push({ role: "bot", text: reply, suggestions });
    saveHistory();
  }, 420);
}

function loadHistory() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(stored)) return false;
    history = stored;
    history.forEach((m) => addMessage(m.role, m.text, m.suggestions || [], false));
    return history.length > 0;
  } catch (e) { return false; }
}

/* ------------------------------------------------------------
   7. EVENT BINDINGS
   ------------------------------------------------------------ */

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-send]");
  if (btn) {
    sendMessage(btn.getAttribute("data-send"));
    $("#sidebar")?.classList.remove("open");
  }
});

$("#sendBtn").addEventListener("click", () => sendMessage());

inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

inputEl.addEventListener("input", () => {
  inputEl.style.height = "auto";
  inputEl.style.height = Math.min(inputEl.scrollHeight, 130) + "px";
});

$("#clearChat").addEventListener("click", () => {
  history = [];
  state = { pending: null, profile: { education: "", branch: "", skills: "", interests: "", goals: "" }, lastCareer: null, lastIntent: null };
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { /* ignore */ }
  messagesEl.innerHTML = "";
  addMessage("bot", WELCOME, MENU_SUGGESTIONS, false);
});

$("#mobileMenu").addEventListener("click", () => {
  document.querySelector(".sidebar")?.classList.toggle("open");
});

/* ------------------------------------------------------------
   8. INIT
   ------------------------------------------------------------ */

const quickCareersEl = $("#quickCareers");
Object.keys(CAREERS).forEach((name) => {
  const b = document.createElement("button");
  b.textContent = name;
  b.setAttribute("data-send", `Tell me about ${name}`);
  quickCareersEl.appendChild(b);
});

if (!loadHistory()) {
  addMessage("bot", WELCOME, MENU_SUGGESTIONS, false);
}
