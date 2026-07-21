import { jsPDF } from 'jspdf';
import fs from 'fs';
import path from 'path';

const doc = new jsPDF({
  orientation: 'portrait',
  unit: 'mm',
  format: 'a4',
});

const pageWidth = 210;
const margin = 14;
const contentWidth = pageWidth - margin * 2;

// Page 1 Setup
let y = 14;

// Header Name
doc.setFont('Helvetica', 'bold');
doc.setFontSize(20);
doc.setTextColor(30, 41, 59);
doc.text('MOHAMMED MISHAL S', pageWidth / 2, y, { align: 'center' });
y += 6;

// Subtitle
doc.setFontSize(10);
doc.setFont('Helvetica', 'bold');
doc.setTextColor(71, 85, 105);
doc.text('FULL STACK DEVELOPER | CYBER SECURITY ANALYST', pageWidth / 2, y, { align: 'center' });
y += 6;

// Social Links & Contact Info Bar
doc.setFontSize(8.5);
doc.setFont('Helvetica', 'normal');
doc.setTextColor(30, 41, 59);
doc.text('www.linkedin.com/in/mishal-shafi-513455393', 14, y);
doc.text('https://github.com/mishalshafi07', 196, y, { align: 'right' });
y += 5;

doc.text('mishalshafi07@gmail.com', 14, y);
doc.text('+974 74403661', 196, y, { align: 'right' });
y += 4.5;

doc.text('Visa Status: Residence Visa', 14, y);
doc.text('Doha, Qatar', 196, y, { align: 'right' });
y += 4;

// Line separator
doc.setLineWidth(0.4);
doc.setDrawColor(30, 41, 59);
doc.line(14, y, 196, y);
y += 6;

function addSectionTitle(title) {
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(title.toUpperCase(), 14, y);
  y += 2;
  doc.setLineWidth(0.3);
  doc.setDrawColor(203, 213, 225);
  doc.line(14, y, 196, y);
  y += 5;
}

// 1. PROFESSIONAL SUMMARY
addSectionTitle('PROFESSIONAL SUMMARY');
doc.setFont('Helvetica', 'normal');
doc.setFontSize(8.5);
doc.setTextColor(51, 65, 85);

const summary = `Motivated and detail-oriented Full Stack Developer with strong expertise in building end-to-end web applications using modern frontend and backend technologies. Skilled in JavaScript, React, Node.js, Express, MongoDB, and MySQL, with hands-on experience developing responsive UIs, REST APIs, and scalable systems. Additionally equipped with basic cybersecurity knowledge, including secure coding practices and understanding common security threats to ensure safer application development. Actively seeking an opportunity to contribute to innovative and impactful projects in a dynamic development team.`;

const splitSummary = doc.splitTextToSize(summary, contentWidth);
doc.text(splitSummary, 14, y);
y += splitSummary.length * 4 + 4;

// 2. TECHNICAL SKILLS
addSectionTitle('TECHNICAL SKILLS');
doc.setFontSize(8.5);

const skillsList = [
  ['Programming Languages:', 'Python, C, JavaScript, MySQL, HTML, Java'],
  ['Tools & Platforms:', 'Jupyter Notebook, Google Colab, GitHub, MongoDB, PyCharm, NetBeans, Visual Studio Code'],
  ['Technologies:', 'Machine Learning (ML), Deep Learning (DL), Natural Language Processing (NLP), AI, CNN, LSTM, LLM'],
  ['Soft Skills:', 'Leadership, Teamwork, Adaptability, Event Management, Communication'],
  ['Network Security:', 'Firewalls, intrusion detection/prevention (IDS/IPS), VPN configuration'],
  ['Cyber threat analysis:', 'Awareness of common cyber threats (malware, phishing, ransomware)']
];

skillsList.forEach(([label, val]) => {
  doc.setFont('Helvetica', 'bold');
  doc.setTextColor(30, 41, 59);
  doc.text(`•  ${label}`, 14, y);
  const labelWidth = doc.getTextWidth(`•  ${label} `);
  doc.setFont('Helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  const splitVal = doc.splitTextToSize(val, contentWidth - labelWidth);
  doc.text(splitVal, 14 + labelWidth, y);
  y += splitVal.length * 4 + 1;
});
y += 3;

// 3. HONORS & ACHIEVEMENTS
addSectionTitle('HONORS & ACHIEVEMENTS');
const honors = [
  'International Business Machines (IBM) certificate in RDBMS (March 2024)',
  'Intercollege IT Fest Manglore (October 2024)',
  'Shortlisted, Best project in department of ICIS (April 2025)',
  'Shortlisted, YIP 6.0 – Early Crop Disease Detection (Sep 2024)',
  'Participated in IT Quiz conducted by Ministry of Defence (June 2025)'
];

doc.setFont('Helvetica', 'normal');
doc.setFontSize(8.5);
doc.setTextColor(51, 65, 85);

honors.forEach((item) => {
  doc.text(`•  ${item}`, 14, y);
  y += 4.5;
});
y += 3;

// 4. PROJECTS
addSectionTitle('PROJECTS');

const projectsList = [
  {
    title: 'AI-DRIVEN CYBERBULLYING DETECTION & HEALTH PROTECTION PLATFORM',
    desc: 'Developed an intelligent system that detects cyberbullying and harmful online content using AI and NLP techniques'
  },
  {
    title: 'HOSPITAL MANAGEMENT SYSTEM',
    desc: 'Created a desktop-based hospital record system using Java and MySQL for seamless patient data management.'
  },
  {
    title: 'AI-POWERED PRAGMATIC BEHAVIOUR ANALYSIS IN CHILDREN',
    desc: 'Designed a system using CNN, LSTM, and LLM to analyze early pragmatic behavior in children via MCQ inputs and real-time video.'
  }
];

projectsList.forEach((proj) => {
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(30, 41, 59);
  doc.text(proj.title, 14, y);
  y += 4;
  doc.setFont('Helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  const splitP = doc.splitTextToSize(proj.desc, contentWidth);
  doc.text(splitP, 14, y);
  y += splitP.length * 4 + 3;
});

// Move to Page 2 for Leadership, Internship, Language
doc.addPage();
y = 16;

// 5. LEADERSHIP EXPERIENCE
addSectionTitle('LEADERSHIP EXPERIENCE');
doc.setFont('Helvetica', 'normal');
doc.setFontSize(8.5);
doc.setTextColor(51, 65, 85);

const leadershipItems = [
  'Sports captain of BCA department , Srinivas College , Mangalore',
  'Organizing committe , IT Fest 2024 , Srinivas College , Mangalore',
  'Team Member , IT & Sports Department BCA , Srinivas College , Mangalore'
];

leadershipItems.forEach((item) => {
  doc.text(item, 14, y);
  y += 4.5;
});
y += 4;

// 6. INTERNSHIP
addSectionTitle('INTERNSHIP');

// Internship 1
doc.setFont('Helvetica', 'bold');
doc.setFontSize(8.5);
doc.setTextColor(30, 41, 59);
doc.text('•  Cyber Security Analyst | Full Stack Developer (6 months)', 14, y);
doc.text('2026', 196, y, { align: 'right' });
y += 4.5;

doc.setFont('Helvetica', 'normal');
doc.setFontSize(8.5);
doc.setTextColor(51, 65, 85);
const int1Bullets = [
  'Performed vulnerability assessments on web applications and systems',
  'Worked on projects focused on application development and technology solutions',
  'Designed and implemented technology-based solutions'
];
int1Bullets.forEach((b) => {
  doc.text(`    ${b}`, 14, y);
  y += 4.5;
});
y += 3;

// Internship 2
doc.setFont('Helvetica', 'bold');
doc.setFontSize(8.5);
doc.setTextColor(30, 41, 59);
doc.text('•  Completed training as computer operator (3 months)', 14, y);
doc.text('2025', 196, y, { align: 'right' });
y += 4.5;

doc.setFont('Helvetica', 'normal');
doc.setFontSize(8.5);
doc.setTextColor(51, 65, 85);
const int2Bullets = [
  'Data Entry & Documentation',
  'System Monitoring & Basic Troubleshooting',
  'Email & Communication Handling'
];
int2Bullets.forEach((b) => {
  doc.text(`    ${b}`, 14, y);
  y += 4.5;
});
y += 4;

// 7. LANGUAGE
addSectionTitle('LANGUAGE');
doc.setFont('Helvetica', 'normal');
doc.setFontSize(8.5);
doc.setTextColor(51, 65, 85);

doc.text('ENGLISH (FLUENT), HINDI (FLUENT), ARABIC (READ AND WRITE), TAMIL (FLUENT),', 14, y);
y += 4.5;
doc.text('MALAYALAM(FLUENT).', 14, y);

// Output PDF file
const publicDir = path.join(process.cwd(), 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}

const outputPath = path.join(publicDir, 'resume.pdf');
const pdfBuffer = Buffer.from(doc.output('arraybuffer'));
fs.writeFileSync(outputPath, pdfBuffer);

console.log(`Generated EXACT ORIGINAL CV PDF at ${outputPath}`);
