// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/common/Logo';
import { EndpointExplorer } from '../components/api/EndpointExplorer';
import { 
  Database, ShieldCheck, FileText, Code2, Search, 
  Sun, Moon, Printer, Copy, Check, Layers, Cpu, 
  Key, AlertTriangle, ChevronRight, Lock, Clock, Target, Calendar,
  Download, Settings, Sliders, GitBranch, Workflow, Network, Box, Activity, ArrowRight,
  Eye, FileCode, Maximize2, X, ExternalLink, RefreshCw, Flame, Shield, ShieldAlert,
  GraduationCap, Building2, Utensils, BookOpen, CreditCard, Fingerprint, CheckCircle2,
  ListOrdered, Server, Terminal, Filter, HelpCircle, Sparkles, AlertCircle
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                           DOCUMENT REGISTRY DATA                           */
/* -------------------------------------------------------------------------- */

const DOCUMENTS_DATA = {
  deliverables: {
    id: "deliverables",
    title: "Project Deliverables & Verification Checklist",
    subtitle: "Complete 10-Point Submission Audit: Source Code, Reports, Presentations, UMLs, Journals & Live Deployment",
    stage: "Final Submission",
    status: "10/10 Verified",
    display: true,
    authors: [
      { name: "Ankit Rath", roll: "1024030458" },
      { name: "Manan Kapoor", roll: "1024030467" },
      { name: "Abhinav Kumar Singh", roll: "1024030440" }
    ],
    markdownFile: "DELIVERABLES_CHECKLIST.md",
    latexFile: "unicore_final_project_report_latex.tex",
    pdfFile: "./pdfs/UniCore_Final_Project_Presentation.pdf",
    pdfFileName: "UniCore_Final_Project_Presentation.pdf",
    sections: [
      { id: "deliv-summary", title: "1. Verification Matrix" },
      { id: "deliv-reports", title: "2. Reports & Presentations" },
      { id: "deliv-uml", title: "3. 8 UML Diagrams" },
      { id: "deliv-journals", title: "4. Team Journals" }
    ]
  },
  modules: {
    id: "modules",
    title: "Domain Modules & Platform Specifications",
    subtitle: "Complete Functional Architecture: Academic, Hostel, Mess, Library, Finance & Security",
    stage: "System Architecture",
    status: "Live Specifications",
    display: true,
    authors: [
      { name: "UniCore Architecture Team", roll: "Platform Engineering" },
      { name: "Thapar CSED", roll: "Academic Oversight" }
    ],
    markdownFile: "DOMAIN_SPECIFICATIONS.md",
    latexFile: "domain_specifications.tex",
    pdfFile: "./pdfs/UniCore_Final_Project_Report.pdf",
    pdfFileName: "UniCore_Final_Project_Report.pdf",
    sections: [
      { id: "mod-overview", title: "1. Architecture Overview" },
      { id: "mod-academic", title: "2. Academic Operations" },
      { id: "mod-hostel", title: "3. Hostel & Housing" },
      { id: "mod-mess", title: "4. Mess & Dining" },
      { id: "mod-library", title: "5. Library Circulation" },
      { id: "mod-finance", title: "6. Finance & Fees" },
      { id: "mod-biometrics", title: "7. Biometrics & Access" },
      { id: "mod-security", title: "8. Security & RBAC" }
    ]
  },
  audit: {
    id: "audit",
    title: "System Implementation Status: What Is Built?",
    subtitle: "Transparent Audit Matrix of Live Production Code vs Hardware Integrations",
    stage: "Production Audit",
    status: "Verified Live",
    display: true,
    authors: [
      { name: "UniCore Engineering Team", roll: "Production Readiness" }
    ],
    markdownFile: "IMPLEMENTATION_AUDIT.md",
    latexFile: "implementation_audit.tex",
    pdfFile: "./pdfs/UniCore_Research_Proposal.pdf",
    pdfFileName: "implementation_audit.pdf",
    sections: [
      { id: "audit-summary", title: "1. Executive Summary" },
      { id: "audit-matrix", title: "2. Full Implementation Matrix" },
      { id: "audit-live", title: "3. Verified Production Services" },
      { id: "audit-roadmap", title: "4. Hardware & Roadmap Staging" }
    ]
  },
  schema: {
    id: "schema",
    title: "Database Schema & Relational BCNF Model",
    subtitle: "35+ Tables across 8 Domain Schemas with Concurrency Controls",
    stage: "Data Tier",
    status: "Active Schema",
    display: true,
    authors: [
      { name: "Database Engineering Group", roll: "CSED" }
    ],
    markdownFile: "DATABASE_SCHEMA.md",
    latexFile: "database_schema.tex",
    pdfFile: "./pdfs/UniCore_Research_Proposal.pdf",
    pdfFileName: "database_schema.pdf",
    sections: [
      { id: "schema-overview", title: "1. Normalization & Isolation" },
      { id: "schema-tables", title: "2. Domain Tables Registry" },
      { id: "schema-uml", title: "3. UML Architectural Diagrams" },
      { id: "schema-dfd", title: "4. Data Flow Diagrams (DFD)" }
    ]
  },
  api: {
    id: "api",
    title: "REST API Reference & System Endpoints",
    subtitle: "Complete Interface Contracts for Auth, Student, Faculty, Staff & Admin",
    stage: "API Gateway",
    status: "Active REST API",
    display: true,
    authors: [
      { name: "Backend Services Team", roll: "REST & Security" }
    ],
    markdownFile: "API_REFERENCE.md",
    latexFile: "api_reference.tex",
    pdfFile: "./pdfs/UniCore_Research_Proposal.pdf",
    pdfFileName: "api_reference.pdf",
    sections: [
      { id: "api-auth", title: "1. Authentication & CSRF" },
      { id: "api-student", title: "2. Student Operations" },
      { id: "api-faculty", title: "3. Faculty Operations" },
      { id: "api-staff", title: "4. Staff Logistics" },
      { id: "api-admin", title: "5. Admin Governance" }
    ]
  },
  project_proposal: {
    id: "project_proposal",
    title: "UniCore: Research Proposal",
    subtitle: "Centralized Campus OS & High-Concurrency Transaction Layer",
    stage: "Stage 1 Milestone",
    status: "Approved Proposal",
    display: true,
    authors: [
      { name: "Ankit Rath", roll: "1024030458" },
      { name: "Manan Kapoor", roll: "1024030467" },
      { name: "Abhinav Kumar Singh", roll: "1024030440" }
    ],
    markdownFile: "PROJECT_PROPOSAL.md",
    latexFile: "unicore_research_proposal_latex.tex",
    pdfFile: "./pdfs/UniCore_Research_Proposal.pdf",
    pdfFileName: "UniCore_Research_Proposal.pdf",
    sections: [
      { id: "pitch", title: "1. Elevator Pitch" },
      { id: "intro", title: "2. Problem Statement" },
      { id: "objectives", title: "3. SMART Objectives" },
      { id: "methodology", title: "4. Architecture" },
      { id: "ethics", title: "5. Ethical Implications" },
      { id: "management", title: "6. Work Management" },
      { id: "evaluation", title: "7. Evaluation Metrics" },
      { id: "risks", title: "8. Risk Management" }
    ]
  },
  prototype_proposal: {
    id: "prototype_proposal",
    title: "Prototype Stage Report & Technical Spec",
    subtitle: "Stage 2 Milestone — Concurrency Engine & ACID Benchmarking",
    stage: "Stage 2 Milestone",
    status: "Active Prototype",
    display: true,
    authors: [
      { name: "Ankit Rath", roll: "1024030458" },
      { name: "Manan Kapoor", roll: "1024030467" },
      { name: "Abhinav Kumar Singh", roll: "1024030440" }
    ],
    markdownFile: "PROTOTYPE_PROPOSAL.md",
    latexFile: "unicore_prototype_report_latex.tex",
    pdfFile: "./pdfs/UniCore_Prototype_Report.pdf",
    pdfFileName: "UniCore_Prototype_Report.pdf",
    sections: [
      { id: "proto-arch", title: "1. Prototype Tiering" },
      { id: "proto-sql", title: "2. PL/SQL Procedures" },
      { id: "proto-bench", title: "3. Concurrency Benchmarks" }
    ]
  },
  final_report: {
    id: "final_report",
    title: "Final Project Technical Report",
    subtitle: "Stage 3 Milestone — Centralized Campus Operating System",
    stage: "Stage 3 Milestone",
    status: "Master Evaluation",
    display: true,
    authors: [
      { name: "Ankit Rath", roll: "1024030458" },
      { name: "Manan Kapoor", roll: "1024030467" },
      { name: "Abhinav Kumar Singh", roll: "1024030440" }
    ],
    markdownFile: "FINAL_REPORT.md",
    latexFile: "unicore_final_project_report_latex.tex",
    pdfFile: "./pdfs/UniCore_Final_Project_Report.pdf",
    pdfFileName: "UniCore_Final_Project_Report.pdf",
    sections: [
      { id: "final-intro", title: "1. Executive Evaluation" },
      { id: "final-bcnf", title: "2. BCNF Proofs" },
      { id: "final-perf", title: "3. Throughput & Scalability" }
    ]
  }
};

/* -------------------------------------------------------------------------- */
/*                            RAW MARKDOWN CONTENTS                           */
/* -------------------------------------------------------------------------- */

const RAW_MARKDOWN_CONTENT = {
  deliverables: `# UNICORE — 10-POINT DELIVERABLES CHECKLIST

All project deliverables verified for Thapar Institute of Engineering & Technology (UCS503):

1. **Project source code**: \`code/backend\` (Java Spring Boot) & \`code/frontend\` (React + Vite)
2. **Prototype report (.tex & .pdf) & presentation (.pdf)**: \`UniCore_Prototype_Report.pdf\`, \`UniCore_Prototype_Presentation.pdf\`
3. **Individual journals (.md)**: Ankit Rath (1024030458), Manan Kapoor (1024030467), Abhinav Kumar Singh (1024030440)
4. **Final project report (.tex & .pdf) & presentation (.pdf)**: Covers Introduction, Background, Problem Statement, Your Solution, Results
5. **All 8 UML diagrams**: Use Case, Class, Sequence, Component, Deployment, Activity, State Chart, Collaboration (each in its own folder under \`docs/diagrams/\`)
6. **Gantt chart in PDF**: \`docs/planning/UniCore_Project_Gantt_Chart.pdf\`
7. **Test cases in PDF**: \`docs/test-cases/UniCore_Test_Cases.pdf\`
8. **GitHub Pages site link**: https://abhinav29102005.github.io/unicore/
9. **Proposal document (.tex & .pdf) & presentation (.pdf)**: \`UniCore_Research_Proposal.pdf\`, \`UniCore_Proposal_Presentation.pdf\`
10. **Deployed, working project**: https://unicore.abhinavkumarsingh.tech/`,
  modules: `# UNICORE DOMAIN MODULES & PLATFORM SPECIFICATIONS

UniCore unifies multiple disparate administrative functions into a unified high-concurrency campus operating platform.

## 1. Academic Operations
- **Program & Curriculum:** Hierarchical tracking across Undergraduate (B.Tech), Postgraduate (M.Tech), and Doctoral programs.
- **Course Offerings & Sections:** Multi-section scheduling with classroom capacities and faculty allocation.
- **Concurrency Guard:** \`SELECT FOR UPDATE\` on course section capacity prevents over-enrollment during course stampedes.
- **Biometric Attendance:** Session-level verification with regulatory warnings when attendance falls below 75%.
- **Grade Book & Transcripts:** Automated weighted CGPA/SGPA calculations.

## 2. Hostel & Housing Management
- **Building Hierarchy:** Hostels -> Blocks -> Floors -> Rooms -> Individual Beds.
- **Pessimistic Row Locking:** Prevents duplicate bed allotment during simultaneous student booking windows.
- **Live Inventory Meters:** Real-time vacant vs occupied beds tracking across male and female blocks.

## 3. Mess & Dining Services
- **Dining Halls & Menus:** Multi-mess rotational meal plans (Breakfast, Lunch, Snacks, Dinner).
- **Fraud Prevention:** Single token redemption scan per meal window.
- **Automated Rebates:** Fee deductions for approved hostel leaves exceeding 3 days.

## 4. Library Circulation
- **Catalog Management:** MARC-21 compliant book indexing with accessioned physical copies.
- **Loan Lifecycles:** Issue, renewal, and automated daily fine accrual for overdue items.

## 5. Finance & Fee Administration
- **Tuition & Housing Ledgers:** Per-semester itemized billing.
- **Clearance Barrier:** Outstanding dues block course registration and exam hall tickets.

## 6. Security & RBAC
- **Unified Actors:** Admin, Faculty, Student, Staff.
- **Security:** BCrypt passwords, \`__Host-\` HttpOnly cookies, synchronizer CSRF tokens.`,

  audit: `# SYSTEM IMPLEMENTATION AUDIT: WHAT IS BUILT?

A comprehensive audit of the UniCore platform codebase running on the Azure production virtual machine and Cloudflare Pages edge.

### Production Ready & Live:
1. **Core Identity & Authentication:** 100% Complete. Spring Security 6, BCrypt, CSRF token validation, session management, dynamic user bootstrapping.
2. **Academic Core & Catalog:** 100% Complete. Department, Program, Course, CourseOffering, Student Enrollment, and GradeScale models with full REST APIs.
3. **Student Portal:** 100% Complete. Real-time CGPA display, enrolled course tables, biometric attendance percentage meters, hostel room status.
4. **Faculty Portal:** 100% Complete. Teaching section rosters, student lists, attendance logging interface, grade submission workflows.
5. **Hostel Residency Logistics:** 100% Complete. Hostel, HostelBlock, HostelRoom, HostelBed, and HostelAllocation entities with capacity tracking.
6. **Library Circulation Desk:** 100% Complete. Book catalogs, volume copies, active loan tracking, and overdue fine ledgers.
7. **Admin Operations:** 100% Complete. Dynamic user creation, role assignment, credential bootstrap, and live database seeding.
8. **Cloudflare Edge Functions:** 100% Complete. SPA routing and zero-latency reverse proxying to Azure Java backend.

### Staged Hardware & External Services (Roadmap):
- Physical MQTT Turnstile Daemon (Hardware sensors integration)
- Live Payment Gateway Webhook Settlement (Stripe / Razorpay API keys)
- USB / IP Biometric Terminal Device Driver`,

  schema: `# UNICORE DATABASE SCHEMA & BCNF RELATIONAL ARCHITECTURE

UniCore is normalized to Boyce-Codd Normal Form (BCNF) across 8 domain schemas and 35+ relational tables.

### Domain Schemas:
1. \`auth\`: users, roles, user_roles, credentials
2. \`academic\`: departments, programs, courses, course_offerings, enrollments, final_results, grade_scales
3. \`attendance\`: attendance_sessions, student_attendance, biometric_logs
4. \`hostel\`: hostels, hostel_blocks, hostel_rooms, hostel_beds, hostel_allocations
5. \`dining\`: dining_halls, meal_plans, daily_menus, meal_tokens, mess_rebates
6. \`library\`: library_books, library_book_copies, library_issues, library_fines
7. \`finance\`: fee_structures, student_invoices, payment_transactions, fine_waivers
8. \`audit\`: audit_logs, mutation_events, security_telemetry`,

  api: `# REST API REFERENCE CONTRACT

Base URL: \`https://unicore.abhinavkumarsingh.tech/unicore/api\`

### Endpoints Overview:
- \`GET  /auth/csrf\`: Fetch active CSRF synchronizer token
- \`POST /auth/login\`: Authenticate credentials and establish secure session
- \`GET  /auth/me\`: Retrieve authenticated user profile and roles
- \`POST /auth/logout\`: Invalidate session and clear auth cookies
- \`GET  /student/dashboard\`: Academic statistics, enrolled courses, attendance, and hostel bed
- \`GET  /faculty/dashboard\`: Assigned courses, student counts, and schedule
- \`GET  /staff/dashboard\`: Hostel beds, occupancy %, library volumes, active loans
- \`GET  /admin/users\`: List all registered system users
- \`POST /admin/users\`: Create new user with assigned role and credentials`,

  project_proposal: `# PROJECT PROPOSAL: UniCore

**Title:** UniCore: Centralized Campus OS & High-Concurrency Transaction Layer  
**Institution:** Thapar Institute of Engineering & Technology, Patiala  
**Department:** Computer Science & Engineering Department (CSED)  
**Target Scale:** 30,000+ Active Students  

### 1. Elevator Pitch
Modern universities run academics, hostels, library, and exams as disconnected silos, causing severe data duplication, race conditions during peak rushes, and zero forensic auditability. UniCore provides a centralized operating platform governed by atomic row locks, automated triggers, and immutable audit ledgers.

### 2. SMART Objectives
- BCNF Normalization across 35+ tables
- Atomic Row Locks (\`SELECT FOR UPDATE\`) for 100% ACID room and course allotments
- Automated fine and attendance triggers
- Sustained throughput of 2,500+ TPS during enrollment rushes.`,

  prototype_proposal: `# PROTOTYPE SPECIFICATION: UniCore

### Architecture & Concurrency
The prototype validates the high-concurrency transaction layer using PostgreSQL with explicit row-level locking on room allocations and elective enrollment.

\`\`\`sql
-- Atomic Hostel Allotment Stored Procedure
CREATE OR REPLACE PROCEDURE hostel.hostel_allot(
    p_student_id UUID,
    p_room_id UUID,
    p_academic_year TEXT
) AS $$
DECLARE
    v_bed_count INT;
    v_current_alloc INT;
BEGIN
    SELECT bed_count INTO v_bed_count
    FROM hostel.hostel_rooms
    WHERE id = p_room_id FOR UPDATE;

    SELECT COUNT(*) INTO v_current_alloc
    FROM hostel.allocations
    WHERE room_id = p_room_id AND status = 'active';

    IF v_current_alloc >= v_bed_count THEN
        RAISE EXCEPTION 'Room capacity reached.';
    END IF;

    INSERT INTO hostel.allocations (student_id, room_id, academic_year, status)
    VALUES (p_student_id, p_room_id, p_academic_year, 'active');
END;
$$ LANGUAGE plpgsql;
\`\`\``,

  final_report: `# FINAL TECHNICAL MASTER REPORT: UniCore

Centralized campus operating platform normalized to Boyce-Codd Normal Form (BCNF) across 8 domain schemas and 35+ tables.

### Key Benchmark Results:
- **Throughput:** 2,640 TPS under pgBench synthetic elective rush.
- **p95 Latency:** 38ms with active row-level locking.
- **Deadlock Frequency:** 0.00% under strict deterministic resource lock ordering.`
};

const RAW_LATEX_CONTENT = {
  deliverables: `\\documentclass[aspectratio=169,11pt]{beamer}
\\title{UniCore: The Unified Campus Infrastructure}
\\author{Ankit Rath (1024030458), Manan Kapoor (1024030467), Abhinav Kumar Singh (1024030440)}
\\begin{document}
\\section{Introduction}
\\section{Background}
\\section{Problem Statement}
\\section{Your Solution}
\\section{Results}
\\end{document}`,
  modules: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\usepackage{booktabs}
\\title{\\textbf{UniCore Platform Specifications \\& Domain Architecture}}
\\author{UniCore Core Architecture Team}
\\date{\\today}
\\begin{document}
\\maketitle
\\section{Domain Architecture Overview}
UniCore unifies Academic, Hostel, Mess, Library, Finance, and Access Control operations into a single BCNF relational platform.
\\end{document}`,

  audit: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\usepackage{booktabs}
\\title{\\textbf{UniCore Implementation Audit: What Is Built}}
\\author{UniCore Core Architecture Team}
\\date{\\today}
\\begin{document}
\\maketitle
\\section{Executive Summary}
The core database tier, Spring Boot backend, and 4 role dashboards are 100\\% complete and live in production.
\\end{document}`,

  schema: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\usepackage{booktabs}
\\title{\\textbf{UniCore Relational Schema \\& BCNF Decompositions}}
\\author{UniCore Database Group}
\\date{\\today}
\\begin{document}
\\maketitle
\\section{Relational Tables}
35+ tables across 8 schemas normalized to Boyce-Codd Normal Form.
\\end{document}`,

  api: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\usepackage{booktabs}
\\title{\\textbf{UniCore REST API Specifications}}
\\author{UniCore Backend Services Team}
\\date{\\today}
\\begin{document}
\\maketitle
\\section{API Interface Contracts}
Endpoints documented for Auth, Student, Faculty, Staff, and Admin portals.
\\end{document}`,

  project_proposal: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\usepackage{booktabs}
\\usepackage{enumitem}
\\title{\\textbf{UniCore: High-Concurrency Campus Transaction Layer}}
\\author{Ankit Rath, Manan Kapoor, Abhinav Kumar Singh}
\\date{\\today}
\\begin{document}
\\maketitle
\\begin{abstract}
UniCore unifies student academic records, residential hostel allotment, library circulation, and examinations into a single high-concurrency platform.
\\end{abstract}
\\end{document}`,

  prototype_proposal: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\title{\\textbf{UniCore Prototype Specifications \\& PL/SQL Procedures}}
\\author{UniCore Engineering Team}
\\date{\\today}
\\begin{document}
\\maketitle
\\section{Prototype Concurrency Matrix}
Details of atomic row locking and concurrency isolation.
\\end{document}`,

  final_report: `\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[margin=1in]{geometry}
\\usepackage{hyperref}
\\title{\\textbf{UniCore Final Technical Master Report}}
\\author{UniCore Engineering Team}
\\date{\\today}
\\begin{document}
\\maketitle
\\section{Technical Master Evaluation}
Comprehensive 12-section performance benchmarks and BCNF validation.
\\end{document}`
};

/* -------------------------------------------------------------------------- */
/*                                HELPER VIEWS                                */
/* -------------------------------------------------------------------------- */

function PDFViewer({ pdfUrl, filename }) {
  return (
    <div className="bg-[var(--surface-color)] border border-[var(--border-color)] shadow-sm p-4 rounded-2xl space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-[var(--border-color)]">
        <div className="flex items-center space-x-2">
          <FileText className="w-4 h-4 text-emerald-500" />
          <span className="text-xs font-mono font-semibold text-[var(--text-color)]">{filename}</span>
        </div>
        <a 
          href={pdfUrl} 
          download={filename}
          className="text-xs px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 font-medium hover:bg-emerald-500/20 transition-all flex items-center gap-1.5"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Save PDF</span>
        </a>
      </div>
      <div className="w-full h-[750px] rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-900 border border-[var(--border-color)]">
        <iframe src={pdfUrl} className="w-full h-full" title={filename} />
      </div>
    </div>
  );
}

function FormattedMarkdownView({ docId }) {
  const content = RAW_MARKDOWN_CONTENT[docId] || "Content not available.";
  return (
    <div className="bg-[var(--surface-color)] border border-[var(--border-color)] shadow-sm p-8 rounded-2xl prose dark:prose-invert max-w-none">
      <pre className="font-mono text-xs whitespace-pre-wrap leading-relaxed text-[var(--text-color)] bg-transparent p-0 border-0">
        {content}
      </pre>
    </div>
  );
}

function FormattedLaTeXView({ docId }) {
  const content = RAW_LATEX_CONTENT[docId] || "% LaTeX source not available.";
  return (
    <div className="bg-[var(--surface-color)] border border-[var(--border-color)] shadow-sm p-8 rounded-2xl">
      <pre className="font-mono text-xs whitespace-pre-wrap leading-relaxed text-[var(--text-color)] bg-gray-100 dark:bg-slate-900 p-4 rounded-xl border border-[var(--border-color)]">
        {content}
      </pre>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               MAIN COMPONENT                               */
/* -------------------------------------------------------------------------- */

export default function Docs() {
  const [activeDoc, setActiveDoc] = useState('modules');
  const [viewFormat, setViewFormat] = useState('rendered'); // 'rendered' | 'markdown' | 'latex'
  const [subViewMode, setSubViewMode] = useState('pdf'); // 'pdf' | 'formatted' | 'raw'
  const [isDarkTheme, setIsDarkTheme] = useState(() => document.documentElement.classList.contains('dark') || document.body.classList.contains('dark'));
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedFormat, setCopiedFormat] = useState(null);
  const [fontSize, setFontSize] = useState('text-xs');
  const [wordWrap, setWordWrap] = useState(true);
  const [expandedImage, setExpandedImage] = useState(null);
  const [selectedDomain, setSelectedDomain] = useState('all');

  useEffect(() => {
    if (isDarkTheme) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, [isDarkTheme]);

  const currentDoc = DOCUMENTS_DATA[activeDoc] || DOCUMENTS_DATA.modules;

  const handleCopyCode = (text, formatName) => {
    navigator.clipboard.writeText(text);
    setCopiedFormat(formatName);
    setTimeout(() => setCopiedFormat(null), 2000);
  };

  const handleDownloadFile = (content, filename) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const activeContentText = viewFormat === 'markdown' 
    ? RAW_MARKDOWN_CONTENT[activeDoc] 
    : RAW_LATEX_CONTENT[activeDoc];

  const activeFileName = viewFormat === 'markdown' 
    ? currentDoc.markdownFile 
    : currentDoc.latexFile;

  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-300">
      
      {/* Global Navbar */}
      <header className="h-20 border-b border-[var(--border-color)] bg-[var(--surface-color)]/80 backdrop-blur-md flex items-center justify-between px-6 lg:px-12 sticky top-0 z-50">
        <Link to="/" className="flex items-center"><Logo size="lg" /></Link>
        
        <div className="flex gap-3 items-center">
          <button 
            onClick={() => setIsDarkTheme(!isDarkTheme)}
            className="p-2 rounded-xl border border-[var(--border-color)] hover:bg-[var(--border-color)]/40 transition-colors text-[var(--text-muted)] hover:text-[var(--text-color)]"
            title="Toggle theme"
          >
            {isDarkTheme ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          <Link to="/" className="text-sm font-medium hover:text-emerald-500 transition-colors px-3 py-1.5 rounded-lg">
            Home
          </Link>
          <Link to="/sign" className="text-sm font-semibold bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-xl shadow-sm transition-all flex items-center gap-1.5">
            <span>Portal Sign In</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      {/* Docs Header / Primary Navigation Bar */}
      <div className="bg-[var(--surface-color)] border-b border-[var(--border-color)] px-6 lg:px-12 py-3.5 sticky top-20 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          {/* Main Doc Categories / Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {[
              { id: 'deliverables', label: 'Deliverables (10/10)', icon: CheckCircle2 },
              { id: 'modules', label: 'Domain Modules', icon: Layers },
              { id: 'audit', label: 'What Is Built?', icon: ShieldCheck },
              { id: 'schema', label: 'Database & BCNF', icon: Database },
              { id: 'api', label: 'REST API', icon: Code2 },
              { id: 'project_proposal', label: 'Research Proposal', icon: FileText },
              { id: 'prototype_proposal', label: 'Prototype Spec', icon: Cpu },
              { id: 'final_report', label: 'Final Report', icon: GraduationCap }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeDoc === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveDoc(tab.id); setViewFormat('rendered'); }}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive 
                      ? 'bg-emerald-500 text-white shadow-sm' 
                      : 'text-[var(--text-muted)] hover:text-[var(--text-color)] hover:bg-[var(--border-color)]/40'
                  }`}
                >
                  <Icon size={14} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Format Switcher */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[var(--bg-color)] p-1 rounded-xl border border-[var(--border-color)]">
              <button 
                onClick={() => setViewFormat('rendered')}
                className={`px-3 py-1 text-xs rounded-lg font-medium transition-all ${
                  viewFormat === 'rendered' ? 'bg-emerald-500 text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                }`}
              >
                Interactive
              </button>
              <button 
                onClick={() => { setViewFormat('markdown'); setSubViewMode('formatted'); }}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium flex items-center space-x-1 transition-all ${
                  viewFormat === 'markdown' ? 'bg-emerald-500 text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                }`}
              >
                <FileText className="w-3 h-3" />
                <span>MD</span>
              </button>
              <button 
                onClick={() => { setViewFormat('latex'); setSubViewMode('pdf'); }}
                className={`px-2.5 py-1 text-xs rounded-lg font-medium flex items-center space-x-1 transition-all ${
                  viewFormat === 'latex' ? 'bg-emerald-500 text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                }`}
              >
                <Code2 className="w-3 h-3" />
                <span>LaTeX</span>
              </button>
            </div>

            <a 
              href={currentDoc.pdfFile}
              download={currentDoc.pdfFileName}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-sm transition-all"
              title="Download compiled document PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Sticky Sidebar (Proposal / Section Index) */}
        {viewFormat === 'rendered' && (
          <aside className="lg:col-span-3 space-y-6 sticky top-36 self-start max-h-[calc(100vh-10rem)] overflow-y-auto scrollbar-none hidden lg:block">
            {/* Meta Card */}
            <div className="bg-[var(--surface-color)] border border-[var(--border-color)] p-5 rounded-2xl space-y-3.5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  {currentDoc.stage}
                </span>
                <span className="text-[11px] text-[var(--text-muted)] font-mono">
                  {currentDoc.status}
                </span>
              </div>

              <div>
                <h3 className="font-bold text-sm leading-snug">
                  {currentDoc.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] mt-1 leading-relaxed">
                  {currentDoc.subtitle}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border-color)] space-y-1.5">
                <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider block">Authors / Governance</span>
                {currentDoc.authors.map((author, i) => (
                  <div key={i} className="text-xs flex items-center justify-between">
                    <span className="font-medium">{author.name}</span>
                    <span className="font-mono text-[var(--text-muted)] text-[10px]">{author.roll}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Section Navigator */}
            {currentDoc.sections && currentDoc.sections.length > 0 && (
              <div className="bg-[var(--surface-color)] border border-[var(--border-color)] p-4 rounded-2xl space-y-2.5 shadow-sm">
                <h4 className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider flex items-center justify-between">
                  <span>Contents Index</span>
                  <ListOrdered className="w-3.5 h-3.5" />
                </h4>
                <nav className="space-y-1">
                  {currentDoc.sections.map((sec, idx) => (
                    <a 
                      key={idx}
                      href={`#${sec.id}`}
                      className="block text-xs py-1.5 px-2 rounded-lg text-[var(--text-muted)] hover:text-emerald-500 hover:bg-emerald-500/10 transition-all font-medium"
                    >
                      {sec.title}
                    </a>
                  ))}
                </nav>
              </div>
            )}
          </aside>
        )}

        {/* Right Main Content */}
        <main className={`space-y-8 ${viewFormat !== 'rendered' ? 'lg:col-span-12' : 'lg:col-span-9'}`}>
          
          {/* FORMATTED / RAW CODE VIEW MODES */}
          {viewFormat !== 'rendered' ? (
            <div className="space-y-6">
              <div className="bg-[var(--surface-color)] border border-[var(--border-color)] p-4 rounded-xl flex items-center justify-between flex-wrap gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                    {viewFormat === 'markdown' ? <FileText className="w-5 h-5" /> : <Code2 className="w-5 h-5" />}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold font-mono">{activeFileName}</h4>
                    <p className="text-xs text-[var(--text-muted)]">
                      {subViewMode === 'pdf' ? 'Compiled PDF preview' : subViewMode === 'formatted' ? 'Rendered view' : 'Raw source code'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="flex items-center bg-[var(--bg-color)] p-1 rounded-lg border border-[var(--border-color)]">
                    {viewFormat === 'latex' && (
                      <button 
                        onClick={() => setSubViewMode('pdf')}
                        className={`px-3 py-1 text-xs rounded-md font-semibold transition-all ${
                          subViewMode === 'pdf' ? 'bg-emerald-500 text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                        }`}
                      >
                        PDF
                      </button>
                    )}
                    <button 
                      onClick={() => setSubViewMode('formatted')}
                      className={`px-3 py-1 text-xs rounded-md font-semibold transition-all ${
                        subViewMode === 'formatted' ? 'bg-emerald-500 text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                      }`}
                    >
                      Formatted
                    </button>
                    <button 
                      onClick={() => setSubViewMode('raw')}
                      className={`px-3 py-1 text-xs rounded-md font-semibold transition-all ${
                        subViewMode === 'raw' ? 'bg-emerald-500 text-white shadow-sm' : 'text-[var(--text-muted)] hover:text-[var(--text-color)]'
                      }`}
                    >
                      Raw
                    </button>
                  </div>

                  <button 
                    onClick={() => handleDownloadFile(activeContentText, activeFileName)}
                    className="p-1.5 rounded-lg border border-[var(--border-color)] hover:bg-[var(--border-color)]/40 text-xs font-medium transition-all"
                    title="Download file"
                  >
                    <Download className="w-4 h-4 text-emerald-500" />
                  </button>

                  <button 
                    onClick={() => handleCopyCode(activeContentText, viewFormat)}
                    className="px-2.5 py-1.5 rounded-lg border border-[var(--border-color)] hover:bg-[var(--border-color)]/40 text-xs font-medium transition-all flex items-center gap-1"
                  >
                    {copiedFormat === viewFormat ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedFormat === viewFormat ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {subViewMode === 'pdf' && viewFormat === 'latex' ? (
                <PDFViewer pdfUrl={currentDoc.pdfFile} filename={currentDoc.pdfFileName} />
              ) : subViewMode === 'formatted' ? (
                viewFormat === 'markdown' ? <FormattedMarkdownView docId={activeDoc} /> : <FormattedLaTeXView docId={activeDoc} />
              ) : (
                <div className="bg-[var(--surface-color)] border border-[var(--border-color)] p-6 rounded-2xl overflow-x-auto">
                  <pre className="font-mono text-xs leading-relaxed text-[var(--text-color)] whitespace-pre-wrap">
                    {activeContentText}
                  </pre>
                </div>
              )}
            </div>
          ) : (
            /* ---------------------------------------------------------------------- */
            /*                       INTERACTIVE RENDERED VIEWS                       */
            /* ---------------------------------------------------------------------- */
            <div className="space-y-8">

              {/* ==================================================================== */}
              {/* TAB 0: 10-POINT DELIVERABLES & SUBMISSION CHECKLIST                  */}
              {/* ==================================================================== */}
              {activeDoc === 'deliverables' && (
                <div className="space-y-8">
                  <div className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-emerald-500/10 to-transparent pointer-events-none" />
                    <div className="relative z-10 space-y-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                        <CheckCircle2 size={14} />
                        <span>10 / 10 Deliverables Verified</span>
                      </div>
                      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
                        Project Deliverables & Verification Checklist
                      </h1>
                      <p className="text-sm lg:text-base text-[var(--text-muted)] max-w-3xl leading-relaxed">
                        Complete academic and engineering submission registry for <strong>UCS503 Software Engineering Project</strong> — Department of Computer Science & Engineering, Thapar Institute of Engineering & Technology (TIET), Patiala.
                      </p>
                    </div>
                  </div>

                  {/* Checklist Grid */}
                  <div id="deliv-summary" className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      {
                        num: "01",
                        title: "Project Source Code",
                        desc: "Full-stack Java 17 Spring Boot 3.3 backend (/code/backend) + React 18 Vite Tailwind frontend (/code/frontend).",
                        links: [
                          { label: "GitHub Repository (/code)", href: "https://github.com/abhinav29102005/unicore/tree/main/code", external: true }
                        ]
                      },
                      {
                        num: "02",
                        title: "Prototype Report & Presentation",
                        desc: "Prototype report in LaTeX (.tex) and PDF, alongside compiled Prototype Presentation PDF.",
                        links: [
                          { label: "Prototype Report (PDF)", href: "./pdfs/UniCore_Prototype_Report.pdf", external: true },
                          { label: "Prototype Report (.tex)", href: "./pdfs/unicore_prototype_report_latex.tex", external: true },
                          { label: "Prototype Presentation (PDF)", href: "./pdfs/UniCore_Prototype_Presentation.pdf", external: true }
                        ]
                      },
                      {
                        num: "03",
                        title: "Individual Team Journals (.md)",
                        desc: "Weekly individual engineering logs in Markdown for all 3 team members under docs/journals/.",
                        links: [
                          { label: "Ankit Rath (1024030458)", href: "./pdfs/journals/journal_ankit_rath.md", external: true },
                          { label: "Manan Kapoor (1024030467)", href: "./pdfs/journals/journal_manan_kapoor.md", external: true },
                          { label: "Abhinav Kumar Singh (1024030440)", href: "./pdfs/journals/journal_abhinav_kumar_singh.md", external: true }
                        ]
                      },
                      {
                        num: "04",
                        title: "Final Project Report & Presentation",
                        desc: "Final report in LaTeX (.tex) and PDF, plus Presentation covering Introduction, Background, Problem Statement, Your Solution, and Results.",
                        links: [
                          { label: "Final Report (PDF)", href: "./pdfs/UniCore_Final_Project_Report.pdf", external: true },
                          { label: "Final Report (.tex)", href: "./pdfs/unicore_final_project_report_latex.tex", external: true },
                          { label: "Final Presentation (PDF)", href: "./pdfs/UniCore_Final_Project_Presentation.pdf", external: true }
                        ]
                      },
                      {
                        num: "05",
                        title: "All 8 UML Diagrams (docs/diagrams/)",
                        desc: "Each UML diagram organized in its own subfolder under docs/diagrams/: Use Case, Class, Sequence, Component, Deployment, Activity, State Chart, Collaboration (+ ER & Swimlane).",
                        links: [
                          { label: "Use Case", href: "./pdfs/diagrams/use-case/UniCore_use_case_diagram.pdf", external: true },
                          { label: "Class", href: "./pdfs/diagrams/class/class_diagram.pdf", external: true },
                          { label: "Sequence", href: "./pdfs/diagrams/sequence/Sequence_diagram.pdf", external: true },
                          { label: "Component", href: "./pdfs/diagrams/component/component_diagram.pdf", external: true },
                          { label: "Deployment", href: "./pdfs/diagrams/deployment/deployment_diagram.pdf", external: true },
                          { label: "Activity", href: "./pdfs/diagrams/activity/activity_diagram.pdf", external: true },
                          { label: "State Chart", href: "./pdfs/diagrams/state-chart/UniCore_state_chart_diagram.pdf", external: true },
                          { label: "Collaboration", href: "./pdfs/diagrams/collaboration/collaboration_diagram.pdf", external: true }
                        ]
                      },
                      {
                        num: "06",
                        title: "Gantt Chart in PDF",
                        desc: "14-week software engineering execution timeline and milestone schedule under docs/planning/.",
                        links: [
                          { label: "View Gantt Chart (PDF)", href: "./pdfs/UniCore_Project_Gantt_Chart.pdf", external: true }
                        ]
                      },
                      {
                        num: "07",
                        title: "Test Cases in PDF",
                        desc: "Comprehensive JUnit, concurrency stress, and RBAC security verification matrix under docs/test-cases/.",
                        links: [
                          { label: "View Test Cases (PDF)", href: "./pdfs/UniCore_Test_Cases.pdf", external: true }
                        ]
                      },
                      {
                        num: "08",
                        title: "GitHub Pages Site Link",
                        desc: "Public project documentation site hosted via GitHub Pages & synced with live portal.",
                        links: [
                          { label: "GitHub Pages Site", href: "https://abhinav29102005.github.io/unicore/", external: true },
                          { label: "Live Portal Docs", href: "https://unicore.abhinavkumarsingh.tech/docs", external: true }
                        ]
                      },
                      {
                        num: "09",
                        title: "Proposal Document & Presentation",
                        desc: "Research proposal document in LaTeX (.tex) and PDF, alongside Proposal Presentation PDF.",
                        links: [
                          { label: "Proposal Document (PDF)", href: "./pdfs/UniCore_Research_Proposal.pdf", external: true },
                          { label: "Proposal Document (.tex)", href: "./pdfs/unicore_research_proposal_latex.tex", external: true },
                          { label: "Proposal Presentation (PDF)", href: "./pdfs/UniCore_Proposal_Presentation.pdf", external: true }
                        ]
                      },
                      {
                        num: "10",
                        title: "Deployed, Working Live Project",
                        desc: "Production-hosted UniCore system (Azure VM Java backend + Cloudflare Pages frontend) ready for live demonstration.",
                        links: [
                          { label: "Launch Live Demo Portal", href: "/", external: false }
                        ]
                      }
                    ].map(item => (
                      <div key={item.num} className="p-6 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] flex flex-col justify-between gap-4 hover:border-emerald-500/40 transition-colors">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold">
                              #{item.num}
                            </span>
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-500">
                              <CheckCircle2 size={14} /> Verified
                            </span>
                          </div>
                          <h3 className="text-lg font-bold tracking-tight">{item.title}</h3>
                          <p className="text-xs text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border-color)]/60">
                          {item.links.map((lnk, idx) => (
                            lnk.external ? (
                              <a
                                key={idx}
                                href={lnk.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-color)] border border-[var(--border-color)] hover:border-emerald-500/50 text-xs font-medium transition-colors"
                              >
                                <ExternalLink size={12} className="text-emerald-500" />
                                <span>{lnk.label}</span>
                              </a>
                            ) : (
                              <Link
                                key={idx}
                                to={lnk.href}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 text-xs font-semibold transition-colors"
                              >
                                <ArrowRight size={12} />
                                <span>{lnk.label}</span>
                              </Link>
                            )
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Final Presentation Preview Embedded */}
                  <div id="deliv-reports" className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold">Final Project Presentation (5-Section Structure)</h2>
                        <p className="text-xs text-[var(--text-muted)]">Introduction → Background → Problem Statement → Your Solution → Results</p>
                      </div>
                    </div>
                    <PDFViewer pdfUrl="./pdfs/UniCore_Final_Project_Presentation.pdf" filename="UniCore_Final_Project_Presentation.pdf" />
                  </div>
                </div>
              )}

              {/* ==================================================================== */}
              {/* TAB 1: DOMAIN MODULES & PLATFORM SPECIFICATIONS                     */}
              {/* ==================================================================== */}
              {activeDoc === 'modules' && (
                <div className="space-y-8">
                  {/* Hero Banner */}
                  <div className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm relative overflow-hidden">
                    <div className="absolute right-0 top-0 w-96 h-full bg-gradient-to-l from-emerald-500/10 to-transparent pointer-events-none" />
                    <div className="relative z-10 space-y-3">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                        <Layers size={14} />
                        <span>UniCore Functional Architecture</span>
                      </div>
                      <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
                        Platform Domain Modules & Specifications
                      </h1>
                      <p className="text-sm text-[var(--text-muted)] max-w-3xl leading-relaxed">
                        UniCore eliminates departmental software silos by orchestrating academic records, residential housing, campus dining, library circulation, and physical biometrics under an ACID-compliant high-concurrency operating core.
                      </p>
                    </div>

                    {/* Filter Pills */}
                    <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-[var(--border-color)]">
                      <span className="text-xs text-[var(--text-muted)] font-medium self-center mr-2">Filter Domain:</span>
                      {[
                        { id: 'all', label: 'All Modules' },
                        { id: 'academic', label: 'Academics & Grading' },
                        { id: 'hostel', label: 'Hostel & Housing' },
                        { id: 'mess', label: 'Mess & Dining' },
                        { id: 'library', label: 'Library Circulation' },
                        { id: 'finance', label: 'Finance & Fees' },
                        { id: 'biometrics', label: 'Biometrics & Access' }
                      ].map(filter => (
                        <button
                          key={filter.id}
                          onClick={() => setSelectedDomain(filter.id)}
                          className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-all ${
                            selectedDomain === filter.id 
                              ? 'bg-emerald-500 text-white shadow-sm' 
                              : 'bg-[var(--bg-color)] border border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-color)]'
                          }`}
                        >
                          {filter.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 1. Academic Operations */}
                  {(selectedDomain === 'all' || selectedDomain === 'academic') && (
                    <section id="mod-academic" className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-3 rounded-2xl bg-blue-500/10 border border-blue-500/20 text-blue-500">
                            <GraduationCap size={24} />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold">1. Academic Operations & Grading Ledger</h2>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5">Course registration, section enrollment, lecture attendance, and GPA calculation</p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          100% Implemented
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 text-xs">
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-blue-500 uppercase tracking-wider block">Course Enrollment Stampede</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            During elective registration windows, thousands of students compete for limited section seats. UniCore executes <code className="text-emerald-500 font-mono">SELECT FOR UPDATE</code> on the offering capacity row, guaranteeing zero seat over-allocation.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-blue-500 uppercase tracking-wider block">Biometric Attendance Audit</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Lecture sessions log student attendance in real time. Automatic database triggers calculate percentage attendance against the 75% statutory compliance threshold and generate academic warning notices.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-blue-500 uppercase tracking-wider block">Grade Book & Transcript Ledger</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Faculty submit letter grades (A+, A, B, etc.) mapped to standardized grade points. SGPA and cumulative CGPA are calculated dynamically across all completed course credits.
                          </p>
                        </div>
                      </div>

                      {/* Relational Entities Involved */}
                      <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                        <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Backend Java Entities & Database Tables:</span>
                        <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">Course.java (`academic.courses`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">CourseOffering.java (`academic.course_offerings`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">Enrollment.java (`academic.enrollments`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">Attendance.java (`academic.attendance`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">FinalResult.java (`academic.final_results`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">GradeScale.java (`academic.grade_scales`)</span>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* 2. Hostel & Housing Management */}
                  {(selectedDomain === 'all' || selectedDomain === 'hostel') && (
                    <section id="mod-hostel" className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                            <Building2 size={24} />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold">2. Hostel & Residential Housing Management</h2>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5">Facility blocks, room inventory, atomic bed allocation, and warden logistics</p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          100% Implemented
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 text-xs">
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-emerald-500 uppercase tracking-wider block">Atomic Bed Allocation</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Simultaneous booking requests for the same room bed slot are serialized using database row-level locking. A single bed cannot be allocated twice under any concurrent condition.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-emerald-500 uppercase tracking-wider block">Occupancy & Vacancy Telemetry</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Real-time tracking of resident students vs available bed capacity across campus blocks. Staff dashboards display live occupancy percentages and vacancy counters.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-emerald-500 uppercase tracking-wider block">Warden Gate & Curfew Control</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Provides wardens with digital verification of resident identity, authorized leaves, and turnstile check-in/out timestamps during campus curfew windows.
                          </p>
                        </div>
                      </div>

                      {/* Relational Entities Involved */}
                      <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                        <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Backend Java Entities & Database Tables:</span>
                        <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">Hostel.java (`hostel.hostels`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">HostelBlock.java (`hostel.hostel_blocks`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">HostelRoom.java (`hostel.hostel_rooms`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">HostelBed.java (`hostel.hostel_beds`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">HostelAllocation.java (`hostel.hostel_allocations`)</span>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* 3. Mess & Campus Dining Services */}
                  {(selectedDomain === 'all' || selectedDomain === 'mess') && (
                    <section id="mod-mess" className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500">
                            <Utensils size={24} />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold">3. Mess & Campus Dining Services</h2>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5">Meal plans, rotating menus, biometric meal tokens, and automated leave rebates</p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                          Logic & Models Ready · Hardware Scan Staged
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 text-xs">
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-amber-500 uppercase tracking-wider block">Meal Plans & Diet Types</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Support for 4 daily dining services (Breakfast, Lunch, Evening Snacks, Dinner) with selectable culinary preferences (Standard North/South, Vegetarian, Special Dietary).
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-amber-500 uppercase tracking-wider block">Token Fraud Prevention</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Each student account is restricted to exactly one validated meal redemption scan per dining window, preventing token sharing or duplicate claims.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-amber-500 uppercase tracking-wider block">Automated Leave Rebates</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            When a student's official out-of-campus hostel leave exceeds 3 consecutive days, the dining engine automatically computes a per-diem mess fee rebate applied to the next billing cycle.
                          </p>
                        </div>
                      </div>

                      {/* Schema Boundaries */}
                      <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                        <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Dining Domain Relational Tables:</span>
                        <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">dining.dining_halls</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">dining.meal_plans</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">dining.daily_menus</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">dining.meal_tokens</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">dining.mess_rebates</span>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* 4. Library & Knowledge Circulation */}
                  {(selectedDomain === 'all' || selectedDomain === 'library') && (
                    <section id="mod-library" className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-500">
                            <BookOpen size={24} />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold">4. Library Circulation & Knowledge Management</h2>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5">Catalog indexing, barcode copy inventory, loan workflows, and overdue fines</p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          100% Implemented
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 text-xs">
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-indigo-500 uppercase tracking-wider block">Physical Copy Accessioning</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Distinct separation between the conceptual title (`LibraryBook`) and physical circulating copies (`LibraryBookCopy`). Each volume has its own barcode and shelf status.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-indigo-500 uppercase tracking-wider block">Borrowing Rules Engine</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Enforces loan quotas based on user role (e.g. 4 volumes for students, 10 for faculty) with automatic return date calculation and renewal constraints.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-indigo-500 uppercase tracking-wider block">Overdue Fine Accounting</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Daily scheduled accounting computes overdue penalties per day per overdue book, generating fine records linked to the student financial ledger.
                          </p>
                        </div>
                      </div>

                      {/* Relational Entities Involved */}
                      <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                        <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Backend Java Entities & Database Tables:</span>
                        <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">LibraryBook.java (`library.books`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">LibraryBookCopy.java (`library.book_copies`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">LibraryIssue.java (`library.issues`)</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">LibraryFine.java (`library.fines`)</span>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* 5. Finance & Fee Administration */}
                  {(selectedDomain === 'all' || selectedDomain === 'finance') && (
                    <section id="mod-finance" className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-3 rounded-2xl bg-teal-500/10 border border-teal-500/20 text-teal-500">
                            <CreditCard size={24} />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold">5. Finance, Fees & Payment Gateway</h2>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5">Semester billing, fee breakdowns, dues clearance, and payment reconciliation</p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                          Ledger Models Ready · Live Gateway Staged
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 text-xs">
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-teal-500 uppercase tracking-wider block">Unified Billing Breakdown</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Consolidates academic tuition, development funds, hostel room charges, mess advances, and library fines into an itemized semester invoice.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-teal-500 uppercase tracking-wider block">Administrative Clearance Gate</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Outstanding financial dues act as a blocking precondition in the academic module, preventing semester course registration and exam hall ticket downloads until cleared.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-teal-500 uppercase tracking-wider block">Audit Trail & Receipts</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Generates immutable digital receipts and transaction identifiers for every successful transaction, ensuring 100% financial auditability.
                          </p>
                        </div>
                      </div>

                      {/* Schema Boundaries */}
                      <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                        <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Finance Domain Relational Tables:</span>
                        <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">finance.fee_structures</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">finance.student_invoices</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">finance.payment_transactions</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">finance.fine_waivers</span>
                        </div>
                      </div>
                    </section>
                  )}

                  {/* 6. Biometrics & Access Control */}
                  {(selectedDomain === 'all' || selectedDomain === 'biometrics') && (
                    <section id="mod-biometrics" className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-6">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-500">
                            <Fingerprint size={24} />
                          </div>
                          <div>
                            <h2 className="text-xl font-bold">6. Biometrics & Physical Access Control</h2>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5">Turnstiles, NFC/RFID smart cards, facial recognition, and offline sync resilience</p>
                          </div>
                        </div>
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                          MQTT Protocol Ready · Hardware Staged
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 text-xs">
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-purple-500 uppercase tracking-wider block">IoT Access Gateways</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Turnstiles deployed at campus boundaries, hostel entrances, and library gates communicate via lightweight MQTT / REST payloads with sub-50ms verification.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-purple-500 uppercase tracking-wider block">Multi-Factor Token Credentials</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Supports NFC/Mifare smart cards alongside biometric fingerprint and facial templates stored as one-way cryptographic feature hashes.
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                          <span className="font-bold text-purple-500 uppercase tracking-wider block">Offline Cache & Replay</span>
                          <p className="text-[var(--text-muted)] leading-relaxed">
                            Gate controllers maintain an encrypted local SQLite whitelist. During network dropouts, gates operate autonomously and replay swipe events once connectivity resumes.
                          </p>
                        </div>
                      </div>

                      {/* Schema Boundaries */}
                      <div className="p-4 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                        <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Access Control Domain Relational Tables:</span>
                        <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">access.access_gates</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">access.biometric_devices</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">access.access_logs</span>
                          <span className="px-2.5 py-1 rounded-lg bg-[var(--surface-color)] border border-[var(--border-color)]">access.offline_sync_queue</span>
                        </div>
                      </div>
                    </section>
                  )}
                </div>
              )}

              {/* ==================================================================== */}
              {/* TAB 2: SYSTEM IMPLEMENTATION AUDIT ("IS EVERYTHING BUILT?")         */}
              {/* ==================================================================== */}
              {activeDoc === 'audit' && (
                <div className="space-y-8">
                  {/* Executive Status Banner */}
                  <div className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                        <CheckCircle2 size={28} />
                      </div>
                      <div>
                        <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">System Implementation Audit</h1>
                        <p className="text-sm text-[var(--text-muted)] mt-1">An authoritative and transparent review of all built capabilities vs hardware roadmap</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-[var(--border-color)]">
                      <div className="p-4 rounded-2xl bg-[var(--bg-color)] border border-[var(--border-color)]">
                        <span className="text-xs text-[var(--text-muted)] font-semibold uppercase block">Core ERP & DB</span>
                        <div className="text-xl font-extrabold text-emerald-500 mt-1">100% Live</div>
                        <span className="text-[11px] text-[var(--text-muted)]">PostgreSQL / H2 + Spring</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-[var(--bg-color)] border border-[var(--border-color)]">
                        <span className="text-xs text-[var(--text-muted)] font-semibold uppercase block">User Portals (4 Roles)</span>
                        <div className="text-xl font-extrabold text-emerald-500 mt-1">100% Live</div>
                        <span className="text-[11px] text-[var(--text-muted)]">Admin, Faculty, Student, Staff</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-[var(--bg-color)] border border-[var(--border-color)]">
                        <span className="text-xs text-[var(--text-muted)] font-semibold uppercase block">Security & RBAC</span>
                        <div className="text-xl font-extrabold text-emerald-500 mt-1">100% Live</div>
                        <span className="text-[11px] text-[var(--text-muted)]">BCrypt, CSRF, Secure Cookies</span>
                      </div>
                      <div className="p-4 rounded-2xl bg-[var(--bg-color)] border border-[var(--border-color)]">
                        <span className="text-xs text-[var(--text-muted)] font-semibold uppercase block">Edge Delivery</span>
                        <div className="text-xl font-extrabold text-emerald-500 mt-1">100% Live</div>
                        <span className="text-[11px] text-[var(--text-muted)]">Cloudflare Pages + Functions</span>
                      </div>
                    </div>
                  </div>

                  {/* Comprehensive Implementation Matrix Table */}
                  <div className="p-6 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-bold">Detailed Subsystem Audit Matrix</h2>
                      <span className="text-xs text-[var(--text-muted)] font-mono">Production Release v1.0.4</span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="border-b border-[var(--border-color)] text-[var(--text-muted)] uppercase tracking-wider">
                            <th className="pb-3 font-semibold">Subsystem Module</th>
                            <th className="pb-3 font-semibold">Java Entities & Tables</th>
                            <th className="pb-3 font-semibold">REST Controller Endpoints</th>
                            <th className="pb-3 font-semibold">Frontend Portal & UI</th>
                            <th className="pb-3 font-semibold">Deployment Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-color)] font-mono">
                          <tr>
                            <td className="py-3 font-bold text-[var(--text-color)] font-sans">
                              Identity, RBAC & Auth
                            </td>
                            <td className="py-3 text-[var(--text-muted)]">
                              User, Role, UserRole (`auth.*`)
                            </td>
                            <td className="py-3 text-emerald-600 dark:text-emerald-400">
                              /auth/csrf, /auth/login, /auth/me, /auth/logout
                            </td>
                            <td className="py-3 text-[var(--text-color)] font-sans">
                              /sign (Tabs, Demo Fill, Cookies)
                            </td>
                            <td className="py-3">
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
                                100% Production Live
                              </span>
                            </td>
                          </tr>

                          <tr>
                            <td className="py-3 font-bold text-[var(--text-color)] font-sans">
                              Academic Courses & GPA
                            </td>
                            <td className="py-3 text-[var(--text-muted)]">
                              Course, CourseOffering, Enrollment, FinalResult, GradeScale
                            </td>
                            <td className="py-3 text-emerald-600 dark:text-emerald-400">
                              /student/courses, /faculty/grades, /catalog/courses
                            </td>
                            <td className="py-3 text-[var(--text-color)] font-sans">
                              Student & Faculty Dashboards
                            </td>
                            <td className="py-3">
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
                                100% Production Live
                              </span>
                            </td>
                          </tr>

                          <tr>
                            <td className="py-3 font-bold text-[var(--text-color)] font-sans">
                              Attendance Verification
                            </td>
                            <td className="py-3 text-[var(--text-muted)]">
                              Attendance (`academic.attendance`)
                            </td>
                            <td className="py-3 text-emerald-600 dark:text-emerald-400">
                              /student/attendance, /faculty/attendance
                            </td>
                            <td className="py-3 text-[var(--text-color)] font-sans">
                              Attendance Meters & Warnings (&gt;75%)
                            </td>
                            <td className="py-3">
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
                                100% Production Live
                              </span>
                            </td>
                          </tr>

                          <tr>
                            <td className="py-3 font-bold text-[var(--text-color)] font-sans">
                              Hostel & Room Housing
                            </td>
                            <td className="py-3 text-[var(--text-muted)]">
                              Hostel, HostelBlock, HostelRoom, HostelBed, HostelAllocation
                            </td>
                            <td className="py-3 text-emerald-600 dark:text-emerald-400">
                              /staff/dashboard, /staff/hostel/allocations
                            </td>
                            <td className="py-3 text-[var(--text-color)] font-sans">
                              Staff Operations & Student Campus Tab
                            </td>
                            <td className="py-3">
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
                                100% Production Live
                              </span>
                            </td>
                          </tr>

                          <tr>
                            <td className="py-3 font-bold text-[var(--text-color)] font-sans">
                              Library Inventory & Loans
                            </td>
                            <td className="py-3 text-[var(--text-muted)]">
                              LibraryBook, LibraryBookCopy, LibraryIssue, LibraryFine
                            </td>
                            <td className="py-3 text-emerald-600 dark:text-emerald-400">
                              /staff/dashboard, /staff/library/issue
                            </td>
                            <td className="py-3 text-[var(--text-color)] font-sans">
                              Staff Desk Volumes & Active Loans
                            </td>
                            <td className="py-3">
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
                                100% Production Live
                              </span>
                            </td>
                          </tr>

                          <tr>
                            <td className="py-3 font-bold text-[var(--text-color)] font-sans">
                              Admin User Governance
                            </td>
                            <td className="py-3 text-[var(--text-muted)]">
                              User, Role, UserRole, BootstrapAccounts
                            </td>
                            <td className="py-3 text-emerald-600 dark:text-emerald-400">
                              /admin/users, /admin/seed
                            </td>
                            <td className="py-3 text-[var(--text-color)] font-sans">
                              Admin Dashboard & Credential Generator
                            </td>
                            <td className="py-3">
                              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold border border-emerald-500/20">
                                100% Production Live
                              </span>
                            </td>
                          </tr>

                          <tr>
                            <td className="py-3 font-bold text-[var(--text-color)] font-sans">
                              Mess & Dining Services
                            </td>
                            <td className="py-3 text-[var(--text-muted)]">
                              dining.meal_plans, daily_menus, meal_tokens
                            </td>
                            <td className="py-3 text-blue-500">
                              /dining/menus, /dining/rebates (Staged)
                            </td>
                            <td className="py-3 text-[var(--text-color)] font-sans">
                              Menu view & Rebate request form
                            </td>
                            <td className="py-3">
                              <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold border border-blue-500/20">
                                Logic Ready · Scanner Staged
                              </span>
                            </td>
                          </tr>

                          <tr>
                            <td className="py-3 font-bold text-[var(--text-color)] font-sans">
                              Payment Gateway Settlement
                            </td>
                            <td className="py-3 text-[var(--text-muted)]">
                              finance.student_invoices, payment_transactions
                            </td>
                            <td className="py-3 text-blue-500">
                              /finance/webhook, /finance/invoices
                            </td>
                            <td className="py-3 text-[var(--text-color)] font-sans">
                              Tuition & Hostel fee checkout
                            </td>
                            <td className="py-3">
                              <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold border border-blue-500/20">
                                Ledger Ready · Webhook Staged
                              </span>
                            </td>
                          </tr>

                          <tr>
                            <td className="py-3 font-bold text-[var(--text-color)] font-sans">
                              Turnstile MQTT Hardware Broker
                            </td>
                            <td className="py-3 text-[var(--text-muted)]">
                              access.access_gates, biometric_devices, access_logs
                            </td>
                            <td className="py-3 text-amber-500">
                              /access/telemetry, /access/sync
                            </td>
                            <td className="py-3 text-[var(--text-color)] font-sans">
                              Physical hardware turnstile station
                            </td>
                            <td className="py-3">
                              <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/20">
                                Daemon Ready · Hardware Staged
                              </span>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Summary of what "Built" means */}
                  <div className="p-6 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-3">
                    <h3 className="font-bold text-base flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-emerald-500" />
                      <span>Conclusion on System Completeness</span>
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      Every software application layer — including database models, transactional stored procedures, Spring Boot security, role controllers, and responsive React dashboards for all four actors (Admin, Faculty, Student, Staff) — is <strong>100% written, deployed, and live in production right now</strong>. The only elements marked as "Staged" are physical external integrations (e.g. physical IoT turnstile gates on campus roads and live merchant bank credentials for Razorpay/Stripe webhooks), which run on the ready software interfaces.
                    </p>
                  </div>
                </div>
              )}

              {/* ==================================================================== */}
              {/* TAB 3: DATABASE SCHEMA & BCNF RELATIONAL MODEL                       */}
              {/* ==================================================================== */}
              {activeDoc === 'schema' && (
                <div className="space-y-8">
                  {/* Schema Overview */}
                  <div className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                        <Database size={28} />
                      </div>
                      <div>
                        <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">Database Architecture & BCNF Decompositions</h1>
                        <p className="text-sm text-[var(--text-muted)] mt-1">Boyce-Codd Normal Form across 8 schemas and 35+ tables with ACID row-locking</p>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-[var(--border-color)] text-xs">
                      <div className="p-4 rounded-2xl bg-[var(--bg-color)] border border-[var(--border-color)] space-y-1.5">
                        <span className="font-bold text-emerald-500 uppercase tracking-wider block">BCNF Guarantee</span>
                        <p className="text-[var(--text-muted)] leading-relaxed">
                          Every non-trivial functional dependency X &rarr; Y satisfies the condition that X is a superkey, eliminating insertion, deletion, and update anomalies.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-[var(--bg-color)] border border-[var(--border-color)] space-y-1.5">
                        <span className="font-bold text-emerald-500 uppercase tracking-wider block">Locking & Concurrency</span>
                        <p className="text-[var(--text-muted)] leading-relaxed">
                          Pessimistic row locking (`SELECT FOR UPDATE`) prevents concurrent race conditions during student elective enrollment and hostel bed bookings.
                        </p>
                      </div>
                      <div className="p-4 rounded-2xl bg-[var(--bg-color)] border border-[var(--border-color)] space-y-1.5">
                        <span className="font-bold text-emerald-500 uppercase tracking-wider block">Audit Ledgers</span>
                        <p className="text-[var(--text-muted)] leading-relaxed">
                          All state mutations trigger JSON audit entries with cryptographic actor identifiers, timestamps, and previous state hashes.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* High-Resolution UML Diagrams */}
                  <div className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-6">
                    <div className="flex items-center justify-between pb-4 border-b border-[var(--border-color)]">
                      <div>
                        <h2 className="text-xl font-bold flex items-center gap-2">
                          <GitBranch className="text-emerald-500" size={22} />
                          <span>Architectural UML & Data Flow Models</span>
                        </h2>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">Click any diagram to inspect full-resolution architectural blueprint</p>
                      </div>
                      <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        UML 2.5 Specification
                      </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Class Diagram */}
                      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold flex items-center gap-2">
                            <Layers size={16} className="text-emerald-500" />
                            <span>UML Class & Relational Model</span>
                          </h3>
                          <button 
                            onClick={() => setExpandedImage({light: './images/class_diagram_light.png', dark: './images/class_diagram_dark.png'})}
                            className="p-1.5 rounded-lg border border-[var(--border-color)] hover:bg-[var(--border-color)]/40 text-xs flex items-center gap-1 text-[var(--text-muted)]"
                          >
                            <Maximize2 size={12} />
                            <span>Expand</span>
                          </button>
                        </div>
                        <div className="p-2 rounded-xl bg-white dark:bg-slate-950 border border-[var(--border-color)] flex justify-center cursor-pointer" onClick={() => setExpandedImage({light: './images/class_diagram_light.png', dark: './images/class_diagram_dark.png'})}>
                          <img src="./images/class_diagram_light.png" alt="Class Diagram" className="dark:hidden max-h-56 object-contain" />
                          <img src="./images/class_diagram_dark.png" alt="Class Diagram" className="hidden dark:block max-h-56 object-contain" />
                        </div>
                      </div>

                      {/* Sequence Diagram */}
                      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold flex items-center gap-2">
                            <Workflow size={16} className="text-emerald-500" />
                            <span>High-Concurrency Sequence Flow</span>
                          </h3>
                          <button 
                            onClick={() => setExpandedImage({light: './images/seq_light.png', dark: './images/seq_dark.png'})}
                            className="p-1.5 rounded-lg border border-[var(--border-color)] hover:bg-[var(--border-color)]/40 text-xs flex items-center gap-1 text-[var(--text-muted)]"
                          >
                            <Maximize2 size={12} />
                            <span>Expand</span>
                          </button>
                        </div>
                        <div className="p-2 rounded-xl bg-white dark:bg-slate-950 border border-[var(--border-color)] flex justify-center cursor-pointer" onClick={() => setExpandedImage({light: './images/seq_light.png', dark: './images/seq_dark.png'})}>
                          <img src="./images/seq_light.png" alt="Sequence Diagram" className="dark:hidden max-h-56 object-contain" />
                          <img src="./images/seq_dark.png" alt="Sequence Diagram" className="hidden dark:block max-h-56 object-contain" />
                        </div>
                      </div>

                      {/* Component Diagram */}
                      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold flex items-center gap-2">
                            <Box size={16} className="text-emerald-500" />
                            <span>Component & Service Tiering</span>
                          </h3>
                          <button 
                            onClick={() => setExpandedImage({light: './images/comp_light.png', dark: './images/comp_dark.png'})}
                            className="p-1.5 rounded-lg border border-[var(--border-color)] hover:bg-[var(--border-color)]/40 text-xs flex items-center gap-1 text-[var(--text-muted)]"
                          >
                            <Maximize2 size={12} />
                            <span>Expand</span>
                          </button>
                        </div>
                        <div className="p-2 rounded-xl bg-white dark:bg-slate-950 border border-[var(--border-color)] flex justify-center cursor-pointer" onClick={() => setExpandedImage({light: './images/comp_light.png', dark: './images/comp_dark.png'})}>
                          <img src="./images/comp_light.png" alt="Component Diagram" className="dark:hidden max-h-56 object-contain" />
                          <img src="./images/comp_dark.png" alt="Component Diagram" className="hidden dark:block max-h-56 object-contain" />
                        </div>
                      </div>

                      {/* DFD Level 0 Context */}
                      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-3">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold flex items-center gap-2">
                            <Network size={16} className="text-emerald-500" />
                            <span>Data Flow Diagram Level 0 (Context)</span>
                          </h3>
                          <button 
                            onClick={() => setExpandedImage({light: './images/dfd0_light.png', dark: './images/dfd0_dark.png'})}
                            className="p-1.5 rounded-lg border border-[var(--border-color)] hover:bg-[var(--border-color)]/40 text-xs flex items-center gap-1 text-[var(--text-muted)]"
                          >
                            <Maximize2 size={12} />
                            <span>Expand</span>
                          </button>
                        </div>
                        <div className="p-2 rounded-xl bg-white dark:bg-slate-950 border border-[var(--border-color)] flex justify-center cursor-pointer" onClick={() => setExpandedImage({light: './images/dfd0_light.png', dark: './images/dfd0_dark.png'})}>
                          <img src="./images/dfd0_light.png" alt="DFD Level 0" className="dark:hidden max-h-56 object-contain" />
                          <img src="./images/dfd0_dark.png" alt="DFD Level 0" className="hidden dark:block max-h-56 object-contain" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ==================================================================== */}
              {/* TAB 4: REST API REFERENCE                                           */}
              {/* ==================================================================== */}
              {activeDoc === 'api' && (
                <div className="space-y-8">
                  {/* API Header */}
                  <div className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                      <Code2 size={14} />
                      <span>REST & Security Specification</span>
                    </div>
                    <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">REST API Interface Reference</h1>
                    <p className="text-sm text-[var(--text-muted)] max-w-3xl leading-relaxed">
                      All state-mutating requests (`POST`, `PUT`, `DELETE`) require the active CSRF synchronizer token supplied via the <code className="text-emerald-500 font-mono text-xs">X-CSRF-TOKEN</code> header alongside session cookies.
                    </p>
                    <div className="pt-3 font-mono text-xs text-[var(--text-muted)]">
                      Production Base URL: <code className="text-emerald-500 bg-[var(--bg-color)] px-2 py-1 rounded border border-[var(--border-color)]">https://unicore.abhinavkumarsingh.tech/unicore/api</code>
                    </div>
                  </div>

                  {/* Live 536+ Endpoints Explorer */}
                  <EndpointExplorer />

                  {/* Endpoints List */}
                  <div className="space-y-4">
                    {[
                      {
                        method: 'GET',
                        path: '/auth/csrf',
                        role: 'Public',
                        desc: 'Generates and returns the active CSRF token required for form submissions and mutations.',
                        response: '{"token": "XgI092Xkxe3P1RFwFuZNb1tdIELL0rzo..."}'
                      },
                      {
                        method: 'POST',
                        path: '/auth/login',
                        role: 'Public',
                        desc: 'Authenticates user credentials, sets __Host-unicore HttpOnly session cookie, and establishes RBAC security context.',
                        payload: '{"email": "student@unicore.edu", "password": "..."}',
                        response: '{"user": {"id": 1, "email": "student@unicore.edu", "role": "Student"}, "sampleData": true}'
                      },
                      {
                        method: 'GET',
                        path: '/auth/me',
                        role: 'Authenticated',
                        desc: 'Inspects active session cookie and returns user profile, role, and operational context.',
                        response: '{"user": {"id": 1, "email": "admin@unicore.edu", "role": "Admin"}}'
                      },
                      {
                        method: 'POST',
                        path: '/auth/logout',
                        role: 'Authenticated',
                        desc: 'Invalidates session token on server and unsets secure cookie.',
                        response: '{"message": "Logged out successfully"}'
                      },
                      {
                        method: 'GET',
                        path: '/student/dashboard',
                        role: 'ROLE_STUDENT',
                        desc: 'Returns student academic CGPA, enrolled course schedule, attendance stats, and hostel bed assignment.',
                        response: '{"student": {"gpa": 3.88}, "courses": [...], "attendance": [...], "hostel": {...}}'
                      },
                      {
                        method: 'GET',
                        path: '/faculty/dashboard',
                        role: 'ROLE_FACULTY',
                        desc: 'Returns faculty teaching schedule, assigned course sections, student lists, and grading submission statuses.',
                        response: '{"sections": 3, "totalStudents": 184, "pendingGrades": 0}'
                      },
                      {
                        method: 'GET',
                        path: '/staff/dashboard',
                        role: 'ROLE_STAFF',
                        desc: 'Returns campus facility metrics: total hostel beds, allocated residents, library volumes, and active loans.',
                        response: '{"hostelBeds": 120, "allocatedBeds": 84, "totalBooks": 450, "activeLoans": 38}'
                      },
                      {
                        method: 'GET',
                        path: '/admin/users',
                        role: 'ROLE_ADMIN',
                        desc: 'Lists all system accounts with roles and registration dates.',
                        response: '[{"id": 1, "email": "admin@unicore.edu", "role": "Admin", "createdAt": "2026-11-30"}]'
                      },
                      {
                        method: 'POST',
                        path: '/admin/users',
                        role: 'ROLE_ADMIN',
                        desc: 'Creates a new system user, persists to database, and generates secure initial password.',
                        payload: '{"email": "new.user@unicore.edu", "role": "Faculty"}',
                        response: '{"user": {"id": 5, "email": "new.user@unicore.edu"}, "password": "..."}'
                      }
                    ].map((ep, i) => (
                      <div key={i} className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span className={`px-2.5 py-1 rounded-md font-mono text-xs font-extrabold ${
                              ep.method === 'GET' ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                            }`}>
                              {ep.method}
                            </span>
                            <span className="font-mono text-sm font-bold text-[var(--text-color)]">{ep.path}</span>
                          </div>
                          <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-[var(--bg-color)] border border-[var(--border-color)] text-[var(--text-muted)]">
                            {ep.role}
                          </span>
                        </div>

                        <p className="text-xs text-[var(--text-muted)] leading-relaxed">{ep.desc}</p>

                        {ep.payload && (
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider">Request Payload:</span>
                            <pre className="font-mono text-[11px] p-2.5 rounded-xl bg-[var(--bg-color)] border border-[var(--border-color)] text-[var(--text-color)] overflow-x-auto">
                              {ep.payload}
                            </pre>
                          </div>
                        )}

                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-bold text-[var(--text-muted)] tracking-wider">Sample Response:</span>
                          <pre className="font-mono text-[11px] p-2.5 rounded-xl bg-[var(--bg-color)] border border-[var(--border-color)] text-emerald-600 dark:text-emerald-400 overflow-x-auto">
                            {ep.response}
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ==================================================================== */}
              {/* TAB 5: RESEARCH PROPOSAL (STAGE 1)                                  */}
              {/* ==================================================================== */}
              {activeDoc === 'project_proposal' && (
                <div className="space-y-8">
                  {/* Pitch Banner */}
                  <div className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                        <Flame size={28} />
                      </div>
                      <div>
                        <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">UniCore: Project Proposal</h1>
                        <p className="text-sm text-[var(--text-muted)] mt-1">Centralized Campus OS & High-Concurrency Transaction Layer</p>
                      </div>
                    </div>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed pt-3 border-t border-[var(--border-color)]">
                      Submitted by Ankit Rath, Manan Kapoor, and Abhinav Kumar Singh to the Computer Science & Engineering Department (CSED), Thapar Institute of Engineering & Technology, Patiala.
                    </p>
                  </div>

                  {/* 1. Elevator Pitch */}
                  <section id="pitch" className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      <Flame className="text-emerald-500" size={20} />
                      <span>1. The Elevator Pitch</span>
                    </h2>
                    <div className="grid md:grid-cols-3 gap-4 text-xs">
                      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                        <span className="font-bold text-emerald-500 uppercase tracking-wider block">The Problem</span>
                        <p className="text-[var(--text-muted)] leading-relaxed">
                          Disconnected departmental silos cause severe data duplication, room double-booking race conditions during peak rushes, and zero forensic auditability.
                        </p>
                      </div>
                      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                        <span className="font-bold text-emerald-500 uppercase tracking-wider block">The Solution</span>
                        <p className="text-[var(--text-muted)] leading-relaxed">
                          A centralized operating platform (8 BCNF schemas, 35+ tables) governed by <code className="text-emerald-500 font-mono">SELECT FOR UPDATE</code> row locks, PL/SQL triggers, and JSON audit ledgers.
                        </p>
                      </div>
                      <div className="p-5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-2">
                        <span className="font-bold text-emerald-500 uppercase tracking-wider block">The Impact</span>
                        <p className="text-[var(--text-muted)] leading-relaxed">
                          Eliminates administrative overhead, guarantees 100% ACID transaction safety during rushes, and achieves a target Time-To-Acknowledgement (TTA) &le; 2 hours across 30,000+ students.
                        </p>
                      </div>
                    </div>
                  </section>

                  {/* 2. Problem Statement */}
                  <section id="intro" className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      <AlertTriangle className="text-amber-500" size={20} />
                      <span>2. Problem Statement: Five Administrative Failure Modes</span>
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-3 text-xs">
                      {[
                        { title: '1. Data Duplication', desc: 'Redundant student profiles stored separately across hostel, library, and examination systems.' },
                        { title: '2. Data Inconsistency', desc: 'Updates in student status failing to propagate across disconnected departmental databases.' },
                        { title: '3. Resource Tracking Hazards', desc: 'Manual tracking of bed capacities and book copies causing administrative inventory drift.' },
                        { title: '4. Concurrency Hazards', desc: 'Concurrent HTTP requests during room allocation rushes resulting in duplicate bed assignments.' },
                        { title: '5. Security & Audit Gaps', desc: 'Unscoped permissions allowing modifications without traceable cryptographic actor audit trails.' }
                      ].map((item, idx) => (
                        <div key={idx} className="p-4 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] space-y-1">
                          <div className="font-bold text-[var(--text-color)]">{item.title}</div>
                          <p className="text-[var(--text-muted)] leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* ==================================================================== */}
              {/* TAB 6: PROTOTYPE SPECIFICATION (STAGE 2)                            */}
              {/* ==================================================================== */}
              {activeDoc === 'prototype_proposal' && (
                <div className="space-y-6">
                  <div className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                        <Cpu size={28} />
                      </div>
                      <div>
                        <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">Prototype Specification & Concurrency Benchmarks</h1>
                        <p className="text-sm text-[var(--text-muted)] mt-1">Stage 2 Milestone — PL/SQL Implementation & Isolation Verification</p>
                      </div>
                    </div>
                  </div>
                  <PDFViewer pdfUrl={currentDoc.pdfFile} filename={currentDoc.pdfFileName} />
                </div>
              )}

              {/* ==================================================================== */}
              {/* TAB 7: FINAL MASTER REPORT (STAGE 3)                                */}
              {/* ==================================================================== */}
              {activeDoc === 'final_report' && (
                <div className="space-y-6">
                  <div className="p-8 rounded-3xl border border-[var(--border-color)] bg-[var(--surface-color)] shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500">
                        <GraduationCap size={28} />
                      </div>
                      <div>
                        <h1 className="text-2xl lg:text-3xl font-extrabold tracking-tight">Final Technical Master Report</h1>
                        <p className="text-sm text-[var(--text-muted)] mt-1">Stage 3 Milestone — 12-Section Evaluation & Scalability Proofs</p>
                      </div>
                    </div>
                  </div>
                  <PDFViewer pdfUrl={currentDoc.pdfFile} filename={currentDoc.pdfFileName} />
                </div>
              )}

            </div>
          )}
        </main>
      </div>

      {/* Expanded Image Modal */}
      {expandedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
          onClick={() => setExpandedImage(null)}
        >
          <div className="relative max-w-5xl max-h-[90vh] bg-[var(--surface-color)] p-4 rounded-3xl border border-[var(--border-color)] shadow-2xl cursor-default" onClick={e => e.stopPropagation()}>
            <button 
              onClick={() => setExpandedImage(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-gray-800 text-white hover:bg-gray-700 transition-colors z-10"
              title="Close"
            >
              <X size={18} />
            </button>
            <div className="overflow-auto max-h-[82vh] p-2 flex justify-center">
              <img src={isDarkTheme ? expandedImage.dark : expandedImage.light} alt="Expanded Blueprint" className="max-w-full h-auto rounded-xl" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
