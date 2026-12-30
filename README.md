# EduCore AI

An education management platform concept designed to bring everyday academic and administrative activities into one place.

I built this project around a simple idea: schools, colleges and coaching centres should be able to manage their operations without having to depend on multiple disconnected systems.

EduCore AI brings together an interactive ERP interface and a landing page that introduces its main features.

## What the project includes

The project is organised around six main modules:

1. **Attendance Management** – GPS-based attendance concept with campus geofencing.
2. **Fee & Billing** – Fee schedules, payment tracking and digital receipt management.
3. **Exam & Results** – Exam grading, result publishing and academic performance tracking.
4. **Role-based Portals** – Separate portal concepts for Dean, Admin, Finance, Faculty, Student and Parent.
5. **Parent Portal** – A unified view for parents to follow their children's academic information.
6. **AI Insights** – An interface concept for identifying attendance trends, fee anomalies and operational issues.

## Interface features

- Interactive ERP preview with module selection.
- Light and dark theme switching.
- Responsive landing page layout.
- Institution registration form with input validation.
- Frequently asked questions section.
- Pricing and feature showcase.
- Interactive navigation between different sections.

## Technologies used

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React
- Motion

## Project structure

```text
Educore AI/
│
├── public/
│   ├── assets/
│   └── aistudio/
│
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── EduCoreLanding.tsx
│   │   ├── ErpPreviewModal.tsx
│   │   ├── HeroMascot.tsx
│   │   ├── ModuleShowcase.tsx
│   │   ├── Navbar.tsx
│   │   └── PricingSection.tsx
│   │
│   └── data/
│       └── landingData.ts
│
├── .env.example
├── .gitignore
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

## Running locally

**Requirements:** Node.js 20.9 or later and npm.

Clone the repository:

```bash
git clone https://github.com/DRoy-005/educore-ai.git
```

Move into the project directory:

```bash
cd educore-ai
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:3000
```

## Build

To create a production build:

```bash
npm run build
```

To run the production build:

```bash
npm start
```

## Current status

EduCore AI is a work in progress. The current project includes the landing page, module showcase and interactive ERP preview interface. Further development can focus on connecting the modules to backend services, persistent data storage, authentication and actual AI-powered functionality.

## Future improvements

- Backend integration and database connectivity.
- Secure login and role-based access control.
- Real-time attendance and fee records.
- Parent and student dashboards.
- AI-powered academic and administrative insights.
- Improved reporting and analytics.

---

**Project:** EduCore AI  
**Repository:** [github.com/DRoy-005/educore-ai](https://github.com/DRoy-005/educore-ai)
