# UniCore — The Unified Campus Infrastructure

[![Live App](https://img.shields.io/badge/Live%20Demo-unicore.abhinavkumarsingh.tech-10b981?style=flat-square)](https://unicore.abhinavkumarsingh.tech/)
[![Docs Portal](https://img.shields.io/badge/Docs%20Portal-%2Fdocs-0f172a?style=flat-square)](https://unicore.abhinavkumarsingh.tech/docs)
[![Java 17](https://img.shields.io/badge/Backend-Java%2017%20%7C%20Spring%20Boot-b91c1c?style=flat-square)](code/backend)
[![React 18](https://img.shields.io/badge/Frontend-React%2018%20%7C%20Vite%20%7C%20Tailwind-2563eb?style=flat-square)](code/frontend)

**UCS503 Software Engineering Project** · Department of Computer Science & Engineering  
**Thapar Institute of Engineering & Technology (Deemed to be University), Patiala**

UniCore replaces fragmented campus portals with a unified, role-segregated Campus Operating Platform. Built on a **Java 17 Spring Boot** REST backend, **Spring Security** RBAC/CSRF protection, **BCNF-normalized** relational persistence, and a **React + Vite + Tailwind CSS** SPA frontend, it synchronizes operations across **Student**, **Faculty**, **Staff**, and **Admin** workspaces in real time.

---

## Live Links

| Resource | URL |
| :--- | :--- |
| **Deployed Application (Live Demo)** | https://unicore.abhinavkumarsingh.tech/ |
| **Interactive Documentation & Deliverables** | https://unicore.abhinavkumarsingh.tech/docs |
| **GitHub Pages Site** | https://abhinav29102005.github.io/unicore/ |
| **Backend Health Endpoint** | https://unicore.abhinavkumarsingh.tech/api/health |

---

## Team Members & Individual Journals

| Team Member | Roll Number | Primary Focus | Individual Journal |
| :--- | :--- | :--- | :--- |
| **Ankit Rath** | `1024030458` | Frontend Architecture, UI/UX Systems, Role Dashboards | [journals/1024030458-ankit/journal.md](journals/1024030458-ankit/journal.md) |
| **Manan Kapoor** | `1024030467` | BCNF Data Modeling, 8 UML Diagrams, QA & Test Matrix | [journals/1024030467-manan/journal.md](journals/1024030467-manan/journal.md) |
| **Abhinav Kumar Singh** | `1024030440` | Spring Boot Backend, Spring Security, Cloud & CI/CD | [journals/1024030440-abhinav/journal.md](journals/1024030440-abhinav/journal.md) |

---

## 10-Point Submission Checklist

| # | Deliverable | Files & Links |
| :- | :--- | :--- |
| **1** | **Project Source Code** | [`code/backend`](code/backend), [`code/frontend`](code/frontend), [`code/database`](code/database) |
| **2** | **Prototype Report (`.tex` & `.pdf`) & Presentation (`.pdf`)** | [`UniCore_Report_Prototype.tex`](project-report-prototype-stage/UniCore_Report_Prototype.tex) · [`UniCore_Report_Prototype.pdf`](project-report-prototype-stage/UniCore_Report_Prototype.pdf) · [`UniCore_Prototype_Presentation.pdf`](project-report-prototype-stage/UniCore_Prototype_Presentation.pdf) |
| **3** | **Individual Member Journals (`.md`)** | [`Ankit (1024030458)`](journals/1024030458-ankit/journal.md) · [`Manan (1024030467)`](journals/1024030467-manan/journal.md) · [`Abhinav (1024030440)`](journals/1024030440-abhinav/journal.md) |
| **4** | **Final Project Report (`.tex` & `.pdf`) & Presentation (`.pdf`)** | [`unicore_final_project_report_latex.tex`](project-report-final/unicore_final_project_report_latex.tex) · [`UniCore_Final_Project_Report.pdf`](project-report-final/UniCore_Final_Project_Report.pdf) · [`UniCore_Final_Project_Presentation.pdf`](project-report-final/UniCore_Final_Project_Presentation.pdf) *(Introduction → Background → Problem Statement → Your Solution → Results)* |
| **5** | **All 8+ UML Diagrams (separate folders under `docs/`)** | [`docs/Diagrams/`](docs/Diagrams/) (`UseCaseDiagram_UniCore`, `Class_Diagram_UniCore`, `SequenceDiagram_UniCore`, `CollaborationDiagram_UniCore`, `DeploymentDiagram_UniCore`, `ActivityDiagram_UniCore`, `StateChartDiagram_UniCore`, `DataFlowDiagram_UniCore`, `UniCore_ER_Diagram`, `UniCore_Swimlane`) |
| **6** | **6-Month Semester Gantt Chart (`.pdf`)** | [`docs/UniCore_Gantt_Chart.pdf`](docs/UniCore_Gantt_Chart.pdf) |
| **7** | **Test Cases Matrix (`.pdf`)** | [`docs/UniCore_Test_Cases.pdf`](docs/UniCore_Test_Cases.pdf) |
| **8** | **GitHub Pages Site Link** | https://abhinav29102005.github.io/unicore/ |
| **9** | **Proposal Document (`.tex` & `.pdf`) & Presentation (`.pdf`)** | [`UniCore_Proposal.tex`](project-proposal/UniCore_Proposal.tex) · [`UniCore_Proposal.pdf`](project-proposal/UniCore_Proposal.pdf) · [`UniCore_Proposal_ppt.pdf`](project-proposal/UniCore_Proposal_ppt.pdf) |
| **10** | **Deployed, Working Live Project** | https://unicore.abhinavkumarsingh.tech/ |

---

## Role Architecture & Cross-Role Synchronization

| Role | Route | Core Responsibilities |
| :--- | :--- | :--- |
| **Student** | `/student` | View enrolled courses & grades, track biometric attendance meters, inspect hostel residency, submit Gate Pass & Mess Rebate requests. |
| **Faculty** | `/faculty` | Manage assigned teaching offerings, commit lecture attendance (syncs to Student attendance & Admin audit), track syllabus milestones, review advising alerts. |
| **Staff** | `/staff` | Manage hostel floor/bed grids, process library loans & overdue fines, approve/reject Student Mess Rebates & Gate Passes. |
| **Admin** | `/admin` | Provision/disable institutional accounts, create/edit **Campus Protocols** (`MIN_ATTENDANCE_PCT`, `MAX_LIBRARY_FINE`, `HOSTEL_CURFEW`, etc.), monitor server telemetry, and inspect the audit ledger. |

---

## Repository Layout

```text
unicore/
├── code/
│   ├── backend/                         # Java 17 + Spring Boot REST API, JPA entities & Spring Security
│   ├── frontend/                        # React 18 + Vite + Tailwind CSS SPA + Cloudflare Pages proxy
│   └── database/                        # BCNF SQL schema, migrations (V001_to_V019.sql) & seed scripts
├── docs/
│   ├── index.md                         # Documentation hub index
│   ├── UniCore_Gantt_Chart.pdf          # 6-month semester schedule (Aug 2026 – Jan 2027)
│   ├── UniCore_Test_Cases.pdf           # Functional, concurrency & RBAC test cases
│   ├── journals/                        # Copies of individual member journals
│   └── Diagrams/                        # All UML diagrams, each in its own folder
├── journals/                            # Individual Markdown journals per team member
├── project-proposal/                    # Proposal LaTeX, PDF & presentation deck
├── project-report-prototype-stage/      # Prototype report LaTeX, PDF & presentation deck
└── project-report-final/                # Final report LaTeX, PDF & 5-section presentation deck
```

---

## Running Locally

### 1. Backend (Java 17 + Spring Boot)
```bash
cd code/backend
./mvnw test                                              # Run JUnit 5 & MockMvc integration tests
./mvnw spring-boot:run -Dspring-boot.run.profiles=h2     # Start API on http://localhost:8080/unicore/api
```

### 2. Frontend (React + Vite)
```bash
cd code/frontend
npm install
npm run dev       # Start dev server
npm run build     # Build production bundle to dist/
```

---

## Technology Stack

- **Backend:** Java 17, Spring Boot, Spring Web, Spring Data JPA, Spring Security (BCrypt, HttpOnly Sessions, CSRF, `@PreAuthorize` IDOR guards), HikariCP
- **Database:** PostgreSQL 16 (BCNF DDL) & H2 (embedded test/production dialect)
- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, Zustand, Framer Motion, Lucide Icons
- **Deployment:** Cloudflare Pages + Edge Functions (`unicore.abhinavkumarsingh.tech`) proxying to Azure VM (`systemd` `unicore.service` on port `9103`)
