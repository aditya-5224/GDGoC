# GDGoC Nexus: Chapter Management & AI Study Platform

GDGoC Nexus is a full-stack-ready, highly interactive developer ecosystem designed for **Google Developer Groups on Campus (GDGoC)** chapters. The platform bridges the gap between students, organizers, and advisors through AI-powered student roadmaps, a simulated geofenced attendance system, verified digital certificates, and a custom Gemini RAG (Retrieval-Augmented Generation) knowledge hub.

---

## 🚀 Key Features

### 1. Student Workspace
*   **Geofenced GPS Check-In Simulator**: A secure radial radar visualizer validating coordinates. Students type the event's unique passcode to claim attendance.
*   **Verified Digital Credentials**: Verified check-ins automatically generate a cryptographically signed, LinkedIn-shareable certificate with QR verification URLs.
*   **Interactive Learning Path Node Tracker**: Direct tracking of official Google Cloud, Mobile (Flutter), or Web Specialization roadmaps with micro-animation visual rewards.
*   **AI Study Mentor**: A conversational study advisor powered by Gemini capable of tutoring on GCP exams, Flutter CustomPainters, or web development practices.

### 2. Organizer Workspace
*   **Gemini Event Blueprinting**: Organizers enter a raw prompt (e.g., *"CustomPainter workshop"*), and Gemini synthesizes complete session agendas, Icebreakers, budget suggestions, and fully copy-pasteable LinkedIn social captions.
*   **Chapter Broadcast Center**: A global broadcast system for deploying sticky, pinned alerts directly to student dashboards.
*   **Semantic AI Knowledge Base**: Organizers seed markdown guides or PDFs into a local semantic index to supply the student RAG search engine with accurate context.

### 3. Administrator Clearances
*   **User Management Board**: Control roles (`STUDENT`, `ORGANIZER`, `ADMIN`) and award or dock contribution XP points.
*   **Compliance Audit & Telemetry Trail**: Track GPS checks, role elevations, and critical database clearings in a high-fidelity console telemetry stream.

---

## 🏗️ Technical Architecture

The codebase follows a strictly modular, clean separation of concerns design pattern to ensure scalability and ease of deployment.

```
                  ┌─────────────────────────────────┐
                  │          Client UI              │
                  │   (React + Vite + Tailwind)     │
                  └────────────────┬────────────────┘
                                   │
                                   ▼
                  ┌─────────────────────────────────┐
                  │       State Orchestrator        │
                  │      (StudentDashboard.tsx)     │
                  └──────┬───────────────────┬──────┘
                         │                   │
                         ▼                   ▼
            ┌────────────────────────┐   ┌───────────────────────┐
            │    Service Abstraction │   │      AI Service       │
            │    (In-memory mock DB) │   │     (Gemini API)      │
            └────────────────────────┘   └───────────────────────┘
```

### 1. Separation of Concerns
*   **Types (`/src/types.ts`)**: Defines compile-time safe TypeScript models representing `Event`, `User`, `Announcement`, `Certificate`, `Notification`, and `AuditLog`.
*   **Services Layer (`/src/services/*`)**: Abstracts CRUD operations and API interactions. These are built as decoupled TypeScript modules that read/write from local memory states, making the system trivial to adapt to persistent REST/Firestore endpoints.
*   **Feature Modules (`/src/components/features/*`)**: Visual dashboards and trackers split cleanly across logical workspaces (e.g., `/overview`, `/knowledge`, `/certificates`, `/organizer`, `/admin`).
*   **Layout Component (`/src/components/layout/*`)**: Shared navigation, dynamic notifications dropdown, and live role-switching bars.

### 2. Design System & UX Principles
*   **Math-Driven Radius Nesting**: Standardized container elements follow consistent ratios (`Inner Radius = Outer Radius - Padding`) for seamless borders.
*   **Warm Dark Mode Neutrals**: Clean HSB saturation utilizing warm-slate hues (`#0A0A0B` up to `#18181B`) avoiding cold pure-black scales.
*   **Micro-Animations & Physics Particles**: Responsive visual satisfaction using `motion/react` physics to float dynamic **"+100 XP"** chips upon user milestone achievements.

---

## 📂 File Structure

```
├── README.md                          # Platform Documentation
├── package.json                       # Workspace Manifest & Scripts
├── tailwind.config.js                 # Tailwind styling rules
├── src
│   ├── main.tsx                       # Main React DOM hydration entrypoint
│   ├── App.tsx                        # Global Router & Mock Authentication Bootstrapper
│   ├── types.ts                       # Typed schemas for Chapter variables
│   ├── index.css                      # Tailwind Directive imports
│   │
│   ├── services/                      # Decoupled state management and AI fetch requests
│   │   ├── aiService.ts               # Gemini SDK event blueprints & semantic RAG search
│   │   ├── adminService.ts            # Audit trails & User adjustments
│   │   ├── eventService.ts            # Chapter event registry
│   │   ├── certificateService.ts      # Digital credentials & digital signature generation
│   │   └── ...
│   │
│   └── components/                    # Reusable visual units
│       ├── StudentDashboard.tsx       # Core orchestrator mounting relevant views
│       ├── layout/
│       │   └── Navbar.tsx             # Shared header profile switches and notification indicators
│       ├── shared/
│       │   ├── RadarMap.tsx           # GPS Coordinate radial tracker canvas
│       │   └── Toast.tsx              # Dynamic floating feedback alerts
│       └── features/
│           ├── overview/              # Interactive StatsRow, UpcomingBookings, and Node roadmaps
│           ├── events/                # EventRegister categories filter
│           ├── certificates/          # CertificatesList sharing card
│           ├── announcements/         # AnnouncementsList feed
│           ├── knowledge/             # Global Semantic search (RAG) and File seeding
│           ├── mentor/                # Chat workspace with AI Study Advisor
│           ├── organizer/             # Event builder, budget blueprint, & campaign prefiller
│           └── admin/                 # UserManagement lists & Trace Audit logs
```

---

## 🛠️ Development & Deployment

### Dependencies
The platform requires standard Node.js environments and uses the following core packages:
*   `react` & `react-dom` (v18+)
*   `vite` (Build tool)
*   `tailwindcss` (Atomic utility classes)
*   `lucide-react` (Vector icons)
*   `motion/react` (Smooth, high-performance visual transitions)

### Local Startup
To launch the development server:
```bash
# 1. Install dependencies
npm install

# 2. Boot local development server on port 3000
npm run dev
```

### Production Build
To package static code ready for static file hosting platforms:
```bash
npm run build
```
The output is bundles under the `/dist` directory.

---

## 🔒 Security & Verification Model
The simulated attendance check-in guarantees credentials integrity:
1.  **Coordinate Radius Constraint**: GPS coords from the browser (or simulator) are verified relative to the target venue location (within `< 20 meters`).
2.  **Passcode Matching**: Verification requires the temporary code generated on the organizer's active podium stream.
3.  **Cryptographic Signatures**: Issued certificates append a hexadecimal signature block based on `SHA256(Student ID + Event Code + Signature Key)` preventing student counterfeiting.
