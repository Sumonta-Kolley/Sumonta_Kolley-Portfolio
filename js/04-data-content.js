const STACK={'Languages':['Python','Java','C','C++','JavaScript','TypeScript','Kotlin','SQL','Verilog','Apache Groovy','PowerShell'],
'AI, ML & Data':['Generative AI','LangChain','Google Gemini API','OpenAI API','Ollama','Groq','scikit-learn','PyTorch','NumPy','Pandas','Matplotlib','Plotly','Streamlit','Power BI','MS Excel (Pivot Tables, XLOOKUP, SUMIFS, COUNTIFS)','Google Analytics','Jupyter'],
'Web & Backend':['HTML5','CSS3','Tailwind CSS','Bootstrap','React','Angular','Node.js','Express.js','Django','Flask','FastAPI','Apache Tomcat'],
'Databases':['PostgreSQL','MySQL','Oracle','MongoDB','SQLite','Neo4j','Firebase'],
'Cloud & DevOps':['Google Cloud (GCP)','AWS','Azure','Docker','Kubernetes','Terraform','Vercel','Render','Git','GitHub','Apache Maven'],
'Tools & Design':['Figma','Canva','Adobe','Postman','Jira','VS Code','JetBrains']};
/* ===== SKILL PROFICIENCY RATINGS (0-100): edit percentages here ===== */
const STACK_LEVELS={
  'Python':92,'Java':86,'C':82,'C++':80,'JavaScript':86,'TypeScript':76,'Kotlin':72,'SQL':88,'Verilog':78,'Apache Groovy':70,'PowerShell':74,
  'Generative AI':90,'LangChain':86,'Google Gemini API':90,'OpenAI API':84,'Ollama':86,'Groq':85,'scikit-learn':82,'PyTorch':78,'NumPy':86,'Pandas':88,'Matplotlib':82,'Plotly':80,'Streamlit':90,'Power BI':86,'MS Excel (Pivot Tables, XLOOKUP, SUMIFS, COUNTIFS)':88,'Google Analytics':84,'Jupyter':88,
  'HTML5':92,'CSS3':88,'Tailwind CSS':85,'Bootstrap':82,'React':82,'Angular':72,'Node.js':80,'Express.js':78,'Django':78,'Flask':82,'FastAPI':84,'Apache Tomcat':72,
  'PostgreSQL':84,'MySQL':86,'Oracle':80,'MongoDB':82,'SQLite':88,'Neo4j':84,'Firebase':84,
  'Google Cloud (GCP)':90,'AWS':84,'Azure':76,'Docker':80,'Kubernetes':74,'Terraform':72,'Vercel':84,'Render':82,'Git':90,'GitHub':92,'Apache Maven':74,
  'Figma':80,'Canva':86,'Adobe':76,'Postman':86,'Jira':78,'VS Code':92,'JetBrains':82
};
const GDEV_PROFILE_URL = 'https://g.dev/sumontakolley';

/* ===== COMMUNITIES FOLDER (20 items) ===== */
const COMMUNITIES_DATA = [
  { title: 'GDG on Campus MCKV Institute of Engineering', date: 'Joined Oct 13, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus Government College of Engineering', date: 'Joined May 10, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus Techno Main Salt Lake - Kolkata', date: 'Joined May 10, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus University of...', date: 'Joined May 10, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus Techno India University', date: 'Joined May 10, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus JIS University - Kolkata', date: 'Joined May 10, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus Guru Nanak Institute of...', date: 'Joined May 10, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus Budge Budge Institute of...', date: 'Joined May 10, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus B. P. Poddar Institute of...', date: 'Joined May 10, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus RCC Institute of Information...', date: 'Joined Apr 22, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus Institute of Engineering...', date: 'Joined Mar 5, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG Ranchi Member', date: 'Joined Feb 22, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus Bengal Institute of Technology', date: 'Joined Feb 22, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG Cloud Kolkata Member', date: 'Joined Feb 22, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG Kolkata Member', date: 'Joined Feb 22, 2026', url: GDEV_PROFILE_URL },
  { title: 'GDG on Campus Heritage Institute of...', date: 'Joined Feb 12, 2026', url: GDEV_PROFILE_URL },
  { title: 'Google Developer Group Member', date: 'Joined Oct 29, 2025', url: GDEV_PROFILE_URL },
  { title: 'Google Developer Group on Campus Member', date: 'Joined Oct 28, 2025', url: GDEV_PROFILE_URL },
  { title: 'Google Cloud Innovator', date: 'Joined Jan 21, 2025', url: GDEV_PROFILE_URL },
  { title: 'Google Developer Program Member', date: 'Joined Oct 24, 2024', url: GDEV_PROFILE_URL }
];

/* ===== EVENTS & WORKSHOPS FOLDER (11 items) ===== */
const EVENTS_DATA = [
  { title: 'GDGoC BIT Orientation Camp: Hands-On Git + GitHub Workshop', date: 'Dec 10, 2026', url: GDEV_PROFILE_URL },
  { title: 'Building Production Apps using Firebase and AI', date: 'Oct 14, 2026', url: GDEV_PROFILE_URL },
  { title: 'TechKotha Episode 3', date: 'May 29, 2026', url: GDEV_PROFILE_URL },
  { title: 'Basics of AI/ML: A Hands-on Workshop', date: 'May 27, 2026', url: GDEV_PROFILE_URL },
  { title: 'Momentum: Tech Edition', date: 'May 21, 2026', url: GDEV_PROFILE_URL },
  { title: 'Build with AI 2026 Attendee', date: 'May 19, 2026', url: GDEV_PROFILE_URL },
  { title: 'Tech and Adda: Where Tech Meets Conversations and Ideas Come Alive', date: 'May 16, 2026', url: GDEV_PROFILE_URL },
  { title: 'Google I/O 2026 - Registered', date: 'Apr 28, 2026', url: GDEV_PROFILE_URL },
  { title: 'Your Next Obsession', date: 'Apr 13, 2026', url: GDEV_PROFILE_URL },
  { title: 'Under the Hood: Lifecycle of an API Call', date: 'Feb 23, 2026', url: GDEV_PROFILE_URL },
  { title: 'Google I/O 2025 - Registered', date: 'Apr 29, 2025', url: GDEV_PROFILE_URL }
];

/* ===== GOOGLE CLOUD ARCADE FOLDER (2 items): replace `image`, `title`, and `caption` here ===== */
const ACHIEVEMENTS=[
  {
    title:'Google Cloud Arcade — Cohort 1 Swags',
    image:'assets/achievement-1.jpg', /* REPLACE: path to your 1st achievement photo */
    alt:'Achievement 1',
    label:'Achievement Photo 1',
    caption:'Season 1 • Legend Tier Unlocked — Arcade Legend, Trooper & Novice tees, dual Google Cloud backpacks, laptop stands & gear (117+ LinkedIn engagements)'
  },
  {
    title:'Google Cloud Arcade — Cohort 2 Swags',
    image:'assets/achievement-2.jpg', /* REPLACE: path to your 2nd achievement photo */
    alt:'Achievement 2',
    label:'Achievement Photo 2',
    caption:'Full-Year 2025 Final Milestone — Google Cloud backpacks, hoodie, tees, bottles, laptop sleeve & collectibles (463+ LinkedIn engagements)'
  }
];
