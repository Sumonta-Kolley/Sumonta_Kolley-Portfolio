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
const BADGES=['Gemini Agent Ready (Apr 2026)','Build with AI 2026 Attendee (May 2026)','Google I/O 2025 & 2026 Registered','Google Cloud Innovator (Jan 2025)','Developer Explorer (Apr 2025)','Get Certified Application (Apr 2026)'];
const COMMS=['Smart India Hackathon (College Level)','Unstop Technical Challenges','GDG Kolkata','GDG Cloud Kolkata','GDG Ranchi','13 GDG on Campus chapters (Kolkata & Howrah)','Techno Bengal Institute of Technology','Heritage','IEM','RCCIIT','MCKV','GCELT','Techno Main Salt Lake','UEM','Techno India University','JIS University','GNIT','BBIT','B.P. Poddar'];
/* ===== ACHIEVEMENTS GALLERY: replace `image` and `caption` with your own two photos ===== */
const ACHIEVEMENTS=[
  {
    image:'assets/achievement-1.jpg', /* REPLACE: path to your 1st achievement photo */
    alt:'Achievement 1',
    label:'Achievement Photo 1',
    caption:'Season 1 • Legend Tier Unlocked — Arcade Legend, Trooper & Novice tees, dual Google Cloud backpacks, laptop stands & gear (117+ LinkedIn engagements)'
  },
  {
    image:'assets/achievement-2.jpg', /* REPLACE: path to your 2nd achievement photo */
    alt:'Achievement 2',
    label:'Achievement Photo 2',
    caption:'Full-Year 2025 Final Milestone — Google Cloud backpacks, hoodie, tees, bottles, laptop sleeve & collectibles (463+ LinkedIn engagements)'
  }
];
