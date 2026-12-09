/* ===== DATA: 47 CERTIFICATIONS =====
 * Usage: C(title, issuer, date, category, featured, expiry, credentialId, verifyUrl, imagePath)
 * - Paste your official verification link as the 8th argument (verifyUrl)
 * - Paste your certificate screenshot path as the 9th argument (imagePath), or save it at certificates/<slug>.png
 */
const G='Google',GC='Google Cloud Skills Boost',AW='Amazon Web Services',LN='LinkedIn',IB='IBM';
const C=(title,issuer,date,category,featured=0,expiry='',credentialId='',verifyUrl=LI_URL,imagePath='')=>({
  id:slug(title),
  title,
  issuer,
  date,
  expiry,
  credentialId,
  category,
  featured:!!featured,
  imagePath:imagePath||('certificates/'+slug(title)+'.png'),
  verifyUrl:verifyUrl||LI_URL
});
const CERTIFICATIONS=[
/* AI & ML (10) */
C('Gemini Certified Educator',G,'Oct 2025','ai',1,'Oct 2028'),
C('Gemini Certified University Student',G,'Oct 2025','ai',1,'Oct 2028'),
C('Building LLM Applications With Prompt Engineering','NVIDIA','May 2025','ai',1),
C('Machine Learning Operations (MLOps) with Vertex AI: Model Evaluation',GC,'May 2025','ai',1),
C('Build Real World AI Applications with Gemini and Imagen',GC,'Feb 2025','ai'),
C('AWS Academy Graduate – AWS Academy Machine Learning Foundations',AW,'Jul 2025','ai',1),
C('Introduction to Machine Learning Concepts','Microsoft','Oct 2025','ai'),
C('Artificial Intelligence Fundamentals',IB,'Sep 2024','ai'),
C('Introduction to Generative AI','Coursera','Apr 2025','ai'),
C('AI Tools Workshop','Be10x','Apr 2025','ai'),
/* Cloud & DB (11) */
C('Oracle Database@AWS Certified Architect Professional','Oracle','Oct 2025','cloud',1),
C('AWS Academy Graduate – AWS Academy Cloud Foundations',AW,'Jul 2025','cloud',1),
C('Neo4j Certified Professional','Neo4j','Jun 2025','cloud',1),
C('Using Neo4j with Python','Neo4j','Jul 2025','cloud'),
C('Build a Secure Google Cloud Network',GC,'Jun 2025','cloud'),
C('Develop Serverless Applications on Cloud Run',GC,'Jun 2025','cloud'),
C('Develop Serverless Apps with Firebase',GC,'Jun 2025','cloud'),
C('The Basics of Google Cloud Compute Skill Badge',GC,'Feb 2025','cloud'),
C('Microsoft 365 Fundamentals (MS-900) Cert Prep by Microsoft Press',LN,'Mar 2025','cloud'),
C('SQL (Basic)','HackerRank','Oct 2026','cloud'),
C('Master Data Management for Beginners','TCS iON','Jun 2025','cloud'),
/* Data & Excel (11) */
C('Google Analytics Certification','Google Digital Academy (Skillshop)','Apr 2026','data',1,'Apr 2027','180408020'),
C('Applied Data Science with Python – Level 2',IB,'Jun 2025','data',1),
C('Data Analysis Using Python',IB,'Jun 2025','data'),
C('Data Visualization with Python',IB,'Jun 2025','data'),
C('Python for Data Science',IB,'Jun 2025','data'),
C('Python 101 for Data Science',IB,'Jun 2025','data'),
C('Data Science & Analytics','HP','Jun 2025','data'),
C('Introduction to Data Analytics in Google Cloud',GC,'Mar 2025','data'),
C('Learning Excel: Data Analysis',LN,'Apr 2025','data'),
C('Excel for Accounting',LN,'May 2026','data'),
C('Python Data Structures and Algorithms',LN,'Apr 2025','data'),
/* Job Simulations (3) */
C('Data Analytics Job Simulation','Deloitte','Jul 2025','jobs'),
C('Coding: Development & Advanced Engineering Job Simulation','Accenture Services Pvt Ltd','Apr 2025','jobs'),
C('Data Analytics Job Simulation (Quantium)','Quantium','Apr 2025','jobs'),
/* Web & Full-Stack (8) */
C('Frontend for Java Full Stack Development','Board Infinity','2025','web'),
C('Learning Full-Stack JavaScript Development: MongoDB, Node, and React',LN,'Apr 2025','web'),
C('SAP S/4HANA Development','SAP','Dec 2024','web'),
C('Web Development Fundamentals',IB,'Oct 2024','web'),
C('Website Development Tutorial','Infosys Springboard','Apr 2025','web'),
C('Introduction to Web Design and Development',LN,'Mar 2025','web'),
C('CSS Fundamentals: Unlock the Power of Web Styling',LN,'Mar 2025','web'),
C('Learning the JavaScript Language',LN,'Apr 2025','web'),
/* Security & More (4) */
C('Cybersecurity Fundamentals',IB,'Mar 2025','sec'),
C('Introduction to Cybersecurity Awareness','Issuer — REPLACE','Jun 2025','sec'),
C('Quantum Computing Fundamentals',LN,'May 2025','sec'),
C('Financial Literacy Course for Bharat','NISM','Nov 2025','sec')
];
const CATS=[['feat','Featured'],['all','All'],['ai','AI & ML'],['cloud','Cloud & DB'],['data','Data & Excel'],['jobs','Job Simulations'],['web','Web & Full-Stack'],['sec','Security & More']];
