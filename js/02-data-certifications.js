/*
 * Easy Certificate Configuration:
 * Add, edit, or swap imageUrl & verificationUrl on any certificate object below.
 */
const CERTIFICATIONS = [
  {
    title: "Gemini Certified Educator",
    issuer: "Google",
    date: "Oct 2025",
    imageUrl: "certificates/gemini-certified-educator.png",
    verificationUrl: LI_URL,
    expiry: "Oct 2028",
    featured: true,
    category: "ai"
  },
  {
    title: "Gemini Certified University Student",
    issuer: "Google",
    date: "Oct 2025",
    imageUrl: "certificates/gemini-certified-university-student.png",
    verificationUrl: LI_URL,
    expiry: "Oct 2028",
    featured: true,
    category: "ai"
  },
  {
    title: "Building LLM Applications With Prompt Engineering",
    issuer: "NVIDIA",
    date: "May 2025",
    imageUrl: "certificates/building-llm-applications-with-prompt-engineering.png",
    verificationUrl: LI_URL,
    featured: true,
    category: "ai"
  },
  {
    title: "Machine Learning Operations (MLOps) with Vertex AI: Model Evaluation",
    issuer: "Google Cloud Skills Boost",
    date: "May 2025",
    imageUrl: "certificates/machine-learning-operations-mlops-with-vertex-ai-model-evaluation.png",
    verificationUrl: LI_URL,
    featured: true,
    category: "ai"
  },
  {
    title: "Build Real World AI Applications with Gemini and Imagen",
    issuer: "Google Cloud Skills Boost",
    date: "Feb 2025",
    imageUrl: "certificates/build-real-world-ai-applications-with-gemini-and-imagen.png",
    verificationUrl: LI_URL,
    category: "ai"
  },
  {
    title: "AWS Academy Graduate – AWS Academy Machine Learning Foundations",
    issuer: "Amazon Web Services",
    date: "Jul 2025",
    imageUrl: "certificates/aws-academy-graduate-aws-academy-machine-learning-foundations.png",
    verificationUrl: LI_URL,
    featured: true,
    category: "ai"
  },
  {
    title: "Introduction to Machine Learning Concepts",
    issuer: "Microsoft",
    date: "Oct 2025",
    imageUrl: "certificates/introduction-to-machine-learning-concepts.png",
    verificationUrl: LI_URL,
    category: "ai"
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM",
    date: "Sep 2024",
    imageUrl: "certificates/artificial-intelligence-fundamentals.png",
    verificationUrl: LI_URL,
    category: "ai"
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Coursera",
    date: "Apr 2025",
    imageUrl: "certificates/introduction-to-generative-ai.png",
    verificationUrl: LI_URL,
    category: "ai"
  },
  {
    title: "AI Tools Workshop",
    issuer: "Be10x",
    date: "Apr 2025",
    imageUrl: "certificates/ai-tools-workshop.png",
    verificationUrl: LI_URL,
    category: "ai"
  },
  {
    title: "Oracle Database@AWS Certified Architect Professional",
    issuer: "Oracle",
    date: "Oct 2025",
    imageUrl: "certificates/oracle-database-aws-certified-architect-professional.png",
    verificationUrl: LI_URL,
    featured: true,
    category: "cloud"
  },
  {
    title: "AWS Academy Graduate – AWS Academy Cloud Foundations",
    issuer: "Amazon Web Services",
    date: "Jul 2025",
    imageUrl: "certificates/aws-academy-graduate-aws-academy-cloud-foundations.png",
    verificationUrl: LI_URL,
    featured: true,
    category: "cloud"
  },
  {
    title: "Neo4j Certified Professional",
    issuer: "Neo4j",
    date: "Jun 2025",
    imageUrl: "certificates/neo4j-certified-professional.png",
    verificationUrl: LI_URL,
    featured: true,
    category: "cloud"
  },
  {
    title: "Using Neo4j with Python",
    issuer: "Neo4j",
    date: "Jul 2025",
    imageUrl: "certificates/using-neo4j-with-python.png",
    verificationUrl: LI_URL,
    category: "cloud"
  },
  {
    title: "Build a Secure Google Cloud Network",
    issuer: "Google Cloud Skills Boost",
    date: "Jun 2025",
    imageUrl: "certificates/build-a-secure-google-cloud-network.png",
    verificationUrl: LI_URL,
    category: "cloud"
  },
  {
    title: "Develop Serverless Applications on Cloud Run",
    issuer: "Google Cloud Skills Boost",
    date: "Jun 2025",
    imageUrl: "certificates/develop-serverless-applications-on-cloud-run.png",
    verificationUrl: LI_URL,
    category: "cloud"
  },
  {
    title: "Develop Serverless Apps with Firebase",
    issuer: "Google Cloud Skills Boost",
    date: "Jun 2025",
    imageUrl: "certificates/develop-serverless-apps-with-firebase.png",
    verificationUrl: LI_URL,
    category: "cloud"
  },
  {
    title: "The Basics of Google Cloud Compute Skill Badge",
    issuer: "Google Cloud Skills Boost",
    date: "Feb 2025",
    imageUrl: "certificates/the-basics-of-google-cloud-compute-skill-badge.png",
    verificationUrl: LI_URL,
    category: "cloud"
  },
  {
    title: "Microsoft 365 Fundamentals (MS-900) Cert Prep by Microsoft Press",
    issuer: "LinkedIn Learning",
    date: "Mar 2025",
    imageUrl: "certificates/microsoft-365-fundamentals-ms-900-cert-prep-by-microsoft-press.png",
    verificationUrl: LI_URL,
    category: "cloud"
  },
  {
    title: "SQL (Basic)",
    issuer: "HackerRank",
    date: "Oct 2026",
    imageUrl: "certificates/sql-basic.png",
    verificationUrl: LI_URL,
    category: "cloud"
  },
  {
    title: "Master Data Management for Beginners",
    issuer: "TCS iON",
    date: "Jun 2025",
    imageUrl: "certificates/master-data-management-for-beginners.png",
    verificationUrl: LI_URL,
    category: "cloud"
  },
  {
    title: "Google Analytics Certification",
    issuer: "Google Digital Academy (Skillshop)",
    date: "Apr 2026",
    imageUrl: "certificates/google-analytics-certification.png",
    verificationUrl: LI_URL,
    expiry: "Apr 2027",
    credentialId: "180408020",
    featured: true,
    category: "data"
  },
  {
    title: "Applied Data Science with Python – Level 2",
    issuer: "IBM",
    date: "Jun 2025",
    imageUrl: "certificates/applied-data-science-with-python-level-2.png",
    verificationUrl: LI_URL,
    featured: true,
    category: "data"
  },
  {
    title: "Data Analysis Using Python",
    issuer: "IBM",
    date: "Jun 2025",
    imageUrl: "certificates/data-analysis-using-python.png",
    verificationUrl: LI_URL,
    category: "data"
  },
  {
    title: "Data Visualization with Python",
    issuer: "IBM",
    date: "Jun 2025",
    imageUrl: "certificates/data-visualization-with-python.png",
    verificationUrl: LI_URL,
    category: "data"
  },
  {
    title: "Python for Data Science",
    issuer: "IBM",
    date: "Jun 2025",
    imageUrl: "certificates/python-for-data-science.png",
    verificationUrl: LI_URL,
    category: "data"
  },
  {
    title: "Python 101 for Data Science",
    issuer: "IBM",
    date: "Jun 2025",
    imageUrl: "certificates/python-101-for-data-science.png",
    verificationUrl: LI_URL,
    category: "data"
  },
  {
    title: "Data Science & Analytics",
    issuer: "HP",
    date: "Jun 2025",
    imageUrl: "certificates/data-science-analytics.png",
    verificationUrl: LI_URL,
    category: "data"
  },
  {
    title: "Introduction to Data Analytics in Google Cloud",
    issuer: "Google Cloud Skills Boost",
    date: "Mar 2025",
    imageUrl: "certificates/introduction-to-data-analytics-in-google-cloud.png",
    verificationUrl: LI_URL,
    category: "data"
  },
  {
    title: "Learning Excel: Data Analysis",
    issuer: "LinkedIn Learning",
    date: "Apr 2025",
    imageUrl: "certificates/learning-excel-data-analysis.png",
    verificationUrl: LI_URL,
    category: "data"
  },
  {
    title: "Excel for Accounting",
    issuer: "LinkedIn Learning",
    date: "May 2026",
    imageUrl: "certificates/excel-for-accounting.png",
    verificationUrl: LI_URL,
    category: "data"
  },
  {
    title: "Python Data Structures and Algorithms",
    issuer: "LinkedIn Learning",
    date: "Apr 2025",
    imageUrl: "certificates/python-data-structures-and-algorithms.png",
    verificationUrl: LI_URL,
    category: "data"
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte",
    date: "Jul 2025",
    imageUrl: "certificates/data-analytics-job-simulation.png",
    verificationUrl: LI_URL,
    category: "jobs"
  },
  {
    title: "Coding: Development & Advanced Engineering Job Simulation",
    issuer: "Accenture Services Pvt Ltd",
    date: "Apr 2025",
    imageUrl: "certificates/coding-development-advanced-engineering-job-simulation.png",
    verificationUrl: LI_URL,
    category: "jobs"
  },
  {
    title: "Data Analytics Job Simulation (Quantium)",
    issuer: "Quantium",
    date: "Apr 2025",
    imageUrl: "certificates/data-analytics-job-simulation-quantium.png",
    verificationUrl: LI_URL,
    category: "jobs"
  },
  {
    title: "Frontend for Java Full Stack Development",
    issuer: "Board Infinity",
    date: "2025",
    imageUrl: "certificates/frontend-for-java-full-stack-development.png",
    verificationUrl: LI_URL,
    category: "web"
  },
  {
    title: "Learning Full-Stack JavaScript Development: MongoDB, Node, and React",
    issuer: "LinkedIn Learning",
    date: "Apr 2025",
    imageUrl: "certificates/learning-full-stack-javascript-development-mongodb-node-and-react.png",
    verificationUrl: LI_URL,
    category: "web"
  },
  {
    title: "SAP S/4HANA Development",
    issuer: "SAP",
    date: "Dec 2024",
    imageUrl: "certificates/sap-s-4hana-development.png",
    verificationUrl: LI_URL,
    category: "web"
  },
  {
    title: "Web Development Fundamentals",
    issuer: "IBM",
    date: "Oct 2024",
    imageUrl: "certificates/web-development-fundamentals.png",
    verificationUrl: LI_URL,
    category: "web"
  },
  {
    title: "Website Development Tutorial",
    issuer: "Infosys Springboard",
    date: "Apr 2025",
    imageUrl: "certificates/website-development-tutorial.png",
    verificationUrl: LI_URL,
    category: "web"
  },
  {
    title: "Introduction to Web Design and Development",
    issuer: "LinkedIn Learning",
    date: "Mar 2025",
    imageUrl: "certificates/introduction-to-web-design-and-development.png",
    verificationUrl: LI_URL,
    category: "web"
  },
  {
    title: "CSS Fundamentals: Unlock the Power of Web Styling",
    issuer: "LinkedIn Learning",
    date: "Mar 2025",
    imageUrl: "certificates/css-fundamentals-unlock-the-power-of-web-styling.png",
    verificationUrl: LI_URL,
    category: "web"
  },
  {
    title: "Learning the JavaScript Language",
    issuer: "LinkedIn Learning",
    date: "Apr 2025",
    imageUrl: "certificates/learning-the-javascript-language.png",
    verificationUrl: LI_URL,
    category: "web"
  },
  {
    title: "Cybersecurity Fundamentals",
    issuer: "IBM",
    date: "Mar 2025",
    imageUrl: "certificates/cybersecurity-fundamentals.png",
    verificationUrl: LI_URL,
    category: "sec"
  },
  {
    title: "Introduction to Cybersecurity Awareness",
    issuer: "Issuer — REPLACE",
    date: "Jun 2025",
    imageUrl: "certificates/introduction-to-cybersecurity-awareness.png",
    verificationUrl: LI_URL,
    category: "sec"
  },
  {
    title: "Quantum Computing Fundamentals",
    issuer: "LinkedIn Learning",
    date: "May 2025",
    imageUrl: "certificates/quantum-computing-fundamentals.png",
    verificationUrl: LI_URL,
    category: "sec"
  },
  {
    title: "Financial Literacy Course for Bharat",
    issuer: "NISM",
    date: "Nov 2025",
    imageUrl: "certificates/financial-literacy-course-for-bharat.png",
    verificationUrl: LI_URL,
    category: "sec"
  }
];
const CATS = [["feat","Featured"],["all","All"],["ai","AI & ML"],["cloud","Cloud & DB"],["data","Data & Excel"],["jobs","Job Simulations"],["web","Web & Full-Stack"],["sec","Security & More"]];
