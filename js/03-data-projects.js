/* ===== DATA: 7 PROJECTS ===== */
const GH='https://github.com/Sumonta-Kolley';
const PROJECTS=[
{t:'Gemini Multimodal Chatbot (Text + Image)',cat:'ai',fl:1,st:['Python','Streamlit','Google Gemini API'],viz:['Image + Text','Gemini Guardrails','Chat UI'],repo:GH /* REPLACE: exact repo URL if different */,
 arch:'Text and image inputs (PNG, JPG, WebP) are validated, sent to Google Gemini under strict system instructions, and rendered in a multi-turn Streamlit chat UI.',
 hl:['Accepts text and multi-format image inputs for cross-modal reasoning via Google Gemini.','Guideline-driven system instructions: describe only observable image evidence and explicitly state uncertainty.','Multi-turn conversation history, input validation, and graceful error handling for empty inputs and API failures.']},
{t:'Smart IT Helpdesk AI Assistant',cat:'ai',fl:1,st:['Python','Ollama','Streamlit','SQLite'],viz:['Laptop Query','Ollama Local LLM','SQLite Ticket DB'],repo:GH /* REPLACE: exact repo URL if different */,
 arch:'A local Ollama LLM answers laptop-inventory queries and creates or tracks support tickets stored in SQLite — everything stays on-device.',
 hl:['Privacy-first local AI assistant: queries laptop inventory, creates tickets, and tracks live ticket status.','Strict grounding rules and input validation so the LLM never fabricates hardware records or ticket IDs.','Returns clear validation errors instead of guessing.']},
{t:'Groq Placement Assistant',cat:'ai',fl:1,st:['Python','Streamlit','LangChain','Groq'],viz:['User Profile','LangChain+Groq Tools','Human Review Queue'],repo:GH /* REPLACE: exact repo URL if different */,
 arch:'LangChain agents on Groq call grounded tools to search internships, verify eligibility and estimate stipends; drafts go to a human review queue.',
 hl:['Tool-augmented: grounded external tools instead of guessing.','Human-in-the-Loop gate: drafts save locally tagged "human review required".','Strict prompting: never claims a submission or invents opportunities.']},
{t:'Netmirror Content Analysis Dashboard',cat:'data',st:['Power BI','Data Analytics','Data Visualization'],viz:'bi',repo:'https://github.com/Sumonta-Kolley/Netmirror_Content_Analysis_Power_Bi',
 arch:'Catalog datasets are modeled and visualized in Power BI as KPIs, trends and audience insights.',hl:['Interactive Power BI content analytics dashboard.','Transforms catalog data into visual KPIs, trends, and audience insights.']},
{t:'Excel Stock Analyzer',cat:'data',st:['MS Excel','Financial Analytics','Formulas'],viz:'line',repo:'https://github.com/Sumonta-Kolley/Excel_Stock_Analyzer',
 arch:'A dynamic Excel model tracks a stock portfolio and calculates returns automatically.',hl:['Automated stock market portfolio tracker.','Return analyzer built with dynamic Excel modeling.']},
{t:'FPGA Traffic Light Controller',cat:'sys',st:['Verilog','FPGA','Digital Logic'],viz:'wave',repo:'https://github.com/Sumonta-Kolley/Traffic_Light_Controller',
 arch:'Hardware-level Verilog controller cycling signals, with an emergency vehicle priority override.',hl:['Hardware-level FPGA traffic light controller.','Automated emergency vehicle priority override system.']},
{t:'Student Management App',cat:'sys',st:['C','Binary File Handling','CLI'],viz:'term',repo:'https://github.com/Sumonta-Kolley/Student_Management_App',
 arch:'A command-line app in C that persists student records in structured binary files.',hl:['Command-line student record management system.','Structured binary file persistence in C.']}
];
const PCAT=[['all','All'],['ai','AI & LLMs'],['data','Data & BI'],['sys','Systems']];
