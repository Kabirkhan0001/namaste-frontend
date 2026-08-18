const pptxgen = require("pptxgenjs");

let pres = new pptxgen();
pres.layout = "LAYOUT_16x9";

// Common Styling (Teal theme to match your UI)
const titleOpts = { x: 0.5, y: 0.5, w: "90%", h: 0.5, fontSize: 32, bold: true, color: "0F766E" }; 
const bodyOpts = { x: 0.5, y: 1.3, w: "90%", h: "75%", fontSize: 20, color: "334155", bullet: true, valign: "top", spaceAfter: 10 };

// Slide 1: Title
let slide1 = pres.addSlide();
slide1.background = { color: "F8FAFC" };
slide1.addText("NAMASTE EHR", { x: "10%", y: "35%", w: "80%", fontSize: 52, bold: true, color: "0F766E", align: "center" });
slide1.addText("Integration of AYUSH systems with standard disease classifications (ICD-11)\nSmart India Hackathon 2026", { x: "10%", y: "55%", w: "80%", fontSize: 22, color: "475569", align: "center" });

// Slide 2: Problem & Solution
let slide2 = pres.addSlide();
slide2.addText("Problem & Proposed Solution", titleOpts);
slide2.addText([
    { text: "The Problem:", options: { bold: true, bullet: false, color: "0F766E" } },
    { text: "AYUSH practitioners use traditional terminologies (e.g., Jwara, Kasa)." },
    { text: "Modern healthcare and insurance rely strictly on ICD-11 standards." },
    { text: "Lack of interoperability leads to rejected claims and isolated data." },
    { text: "\nOur Solution:", options: { bold: true, bullet: false, color: "0F766E" } },
    { text: "Live AI Mapping Engine to translate AYUSH terms to ICD-11 in real-time." },
    { text: "Human-in-the-Loop Validation for guaranteed clinical safety." },
    { text: "ABDM & FHIR Compliant Architecture for seamless integration." }
], bodyOpts);

// Slide 3: Architecture
let slide3 = pres.addSlide();
slide3.addText("Technical Architecture", titleOpts);
slide3.addText([
    { text: "1. Clinical Input (Frontend): Doctor enters diagnosis via our React SPA." },
    { text: "2. API Gateway: Frontend securely routes the request to the backend." },
    { text: "3. AI/NLP Engine (Backend): Python FastAPI checks Vector DB for semantic match." },
    { text: "4. Decision Logic (Our USP):" },
    { text: "If Confidence > 90%: Auto-mapped to ICD-11 seamlessly.", options: { indentLevel: 1 } },
    { text: "If Confidence < 90%: Flagged for CMO / Admin Verification.", options: { indentLevel: 1 } },
    { text: "5. Output: Standardized clinical record generated in HL7/FHIR format." }
], bodyOpts);

// Slide 4: Tech Stack
let slide4 = pres.addSlide();
slide4.addText("Technology Stack", titleOpts);
slide4.addText([
    { text: "Frontend (UI/UX): React.js, Vite, Tailwind CSS, Recharts." },
    { text: "Backend & APIs: Node.js/Express.js (Routing), Python FastAPI (NLP Engine)." },
    { text: "Database: PostgreSQL (Patient Data), MongoDB/VectorDB (Clinical Data)." },
    { text: "Standards & Security: HL7/FHIR, JWT Auth, AES-256 Encryption." }
], bodyOpts);

// Slide 5: Use Cases
let slide5 = pres.addSlide();
slide5.addText("Use Cases & Beneficiaries", titleOpts);
slide5.addText([
    { text: "AYUSH Practitioners: Continue using familiar terms without learning complex codes." },
    { text: "Patients: Enjoy seamless health insurance claims for traditional treatments." },
    { text: "Ministry of Ayush: Access real-time analytics and epidemiological tracking." },
    { text: "Insurance Companies: Automate claim processing using standard billing codes." }
], bodyOpts);

// Slide 6: USP / Showstoppers
let slide6 = pres.addSlide();
slide6.addText("Showstoppers & USP", titleOpts);
slide6.addText([
    { text: "Zero-Touch AI Standardization: Cuts documentation time by 40%." },
    { text: "Fail-Safe Verification System: Ensures zero autonomous medical errors." },
    { text: "Enterprise-Grade Analytics: Real-time visual tracking of mapping accuracy." },
    { text: "API-First Interoperability: Can be plugged into any existing hospital software." }
], bodyOpts);

// Slide 7: Future Scope
let slide7 = pres.addSlide();
slide7.addText("Future Scope", titleOpts);
slide7.addText([
    { text: "Voice-to-EHR: Multilingual speech-to-text for dictating prescriptions." },
    { text: "ABHA Integration: Direct Ayushman Bharat Health Account generation." },
    { text: "Mobile Application: React Native version for rural areas with offline-sync." }
], bodyOpts);

// Generate the PPT file
pres.writeFile({ fileName: "NAMASTE_EHR_SIH_Presentation.pptx" }).then(() => {
    console.log("🔥 BOOM! Tera PPT generate ho gaya bhai! Check your folder for 'NAMASTE_EHR_SIH_Presentation.pptx'");
});