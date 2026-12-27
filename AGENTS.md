AGENTS.md — Sales Analytics Dashboard
1. Project Overview
Build a modern, responsive Sales Analytics Dashboard using Next.js 15, TypeScript, and Tailwind CSS.
The application will display yearly sales analytics for 2022, 2023, and 2024 using interactive charts and mock sales datasets.
The main objective is to demonstrate:
- Atomic Design / Atomic Structural Principles.
- Reusable and modular React components.
- Data visualization using Recharts.
- TypeScript best practices.
- Responsive dashboard UI.
- Clean project architecture and documentation.
The project should be simple, professional, maintainable, and easy to extend.
2. Technology Stack
Use the following technologies:
- Framework: Next.js 15 (App Router)
- Language: TypeScript
- Styling: Tailwind CSS
- Chart Library: Recharts
- Icons: Lucide React
- UI Components: Shadcn UI (optional)
- Package Manager: npm
- Version Control: Git and GitHub
Do not introduce unnecessary dependencies.
3. Core Requirements
A. Dashboard
Create a dashboard page at:
/dashboard
The dashboard should contain:
- Dashboard header.
- Year selection (2022, 2023, 2024).
- Total sales summary.
- Total orders summary.
- Average sales summary.
- Sales visualization section.
- Custom sales threshold filter.
- Chart type selector.
The dashboard should have a clean and intuitive layout.
B. Sales Data
Create mock sales datasets for:
- 2022
- 2023
- 2024
Use realistic-looking sales data inspired by common retail/e-commerce datasets available on Kaggle.
Important:
- Do not claim that mock data was directly downloaded from Kaggle.
- Keep the data in separate TypeScript files.
- Use monthly sales records (January–December).
- Include sales revenue and order counts.
- Use consistent data structures across all years.
- Clearly identify the data as mock/demo data.
Example data structure:
export interface SalesData {
  month: string;
  sales: number;
  orders: number;
}
C. Interactive Charts
Implement reusable chart components using Recharts.
Required chart types:
1. Bar Chart
2. Line Chart
3. Pie Chart
Features:
- Switch between chart types.
- Update charts when the selected year changes.
- Display tooltips.
- Show appropriate chart legends.
- Use responsive containers.
- Format sales values as currency (BDT).
- Handle empty datasets gracefully.
D. Custom Sales Threshold Filter
Add an input field that allows users to enter a custom sales threshold.
Expected behavior:
- Users can enter a minimum sales amount.
- Filter the displayed monthly sales records.
- Update the visualization based on the selected threshold.
- Validate user input.
- Provide a reset option.
The filter must work with all supported chart types.
E. Dashboard Statistics
Create reusable summary cards displaying:
- Total Revenue
- Total Orders
- Average Monthly Revenue
Calculate these values dynamically from the selected year's dataset.
Do not hardcode calculated statistics.
4. Atomic Design Architecture
Follow Atomic Design principles to keep the application modular and reusable.
Organize components into the following levels:
Atoms
Smallest reusable UI elements.
Examples:
- Button
- Input
- Badge
- Select
- Card
- Chart Tooltip
Molecules
Combinations of atoms that perform a specific function.
Examples:
- Year Selector
- Chart Type Selector
- Sales Filter
- Stat Card
- Dashboard Header
Organisms
Larger reusable UI sections.
Examples:
- Sales Overview
- Sales Chart
- Statistics Section
- Dashboard Sidebar
- Dashboard Header Section
Templates
Page-level layouts that define the overall structure.
Examples:
- Dashboard Layout
Pages
Actual application routes.
Examples:
- Dashboard Page (/dashboard)
Avoid unnecessary component abstraction. Create reusable components when they provide meaningful value.
5. Suggested Folder Structure
Follow this project structure:
sales-analytics-dashboard/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── atoms/
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   └── badge.tsx
│   │   │
│   │   ├── molecules/
│   │   │   ├── stat-card.tsx
│   │   │   ├── year-selector.tsx
│   │   │   ├── chart-type-selector.tsx
│   │   │   └── sales-filter.tsx
│   │   │
│   │   ├── organisms/
│   │   │   ├── dashboard-header.tsx
│   │   │   ├── sales-overview.tsx
│   │   │   ├── sales-chart.tsx
│   │   │   └── statistics-section.tsx
│   │   │
│   │   └── templates/
│   │       └── dashboard-layout.tsx
│   │
│   ├── data/
│   │   ├── sales-2022.ts
│   │   ├── sales-2023.ts
│   │   └── sales-2024.ts
│   │
│   ├── hooks/
│   │   └── use-sales-data.ts
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   └── sales-utils.ts
│   │
│   └── types/
│       └── sales.ts
│
├── AGENTS.md
├── README.md
├── package.json
├── tsconfig.json
└── .gitignore
You may adjust the structure when necessary, but maintain clear separation of concerns.
6. UI/UX Design Guidelines
Create a modern SaaS-style analytics dashboard.
Design principles:
- Minimal and professional interface.
- Clean typography.
- Consistent spacing.
- Rounded cards.
- Subtle borders and shadows.
- Clear visual hierarchy.
- Responsive layouts.
- Accessible colors and controls.
Suggested visual direction:
- Background: Light neutral gray.
- Cards: White.
- Primary: Indigo or blue.
- Secondary: Slate.
- Positive indicators: Green.
- Typography: Inter or Geist.
Avoid generic or overly decorative UI.
The dashboard must work on:
- Desktop
- Tablet
- Mobile
7. State Management
Use React hooks for local dashboard state.
Required state:
- Selected year.
- Selected chart type.
- Sales threshold.
Use derived values and memoization where appropriate.
Avoid unnecessary global state management libraries.
Keep chart components reusable and pass data through props.
8. API Integration (Future Enhancement)
The initial version should use local mock data.
However, organize the data access layer so that an external API can replace the mock data in the future.
Do not build a backend or introduce unnecessary API complexity for the initial assignment.
9. Code Quality Guidelines
Follow these rules:
- Use TypeScript strictly.
- Avoid any.
- Use functional React components.
- Prefer Server Components by default.
- Use Client Components only where interactivity is required.
- Use meaningful component and variable names.
- Keep components small and focused.
- Extract reusable business logic into utility functions.
- Avoid duplicated code.
- Follow ESLint and Next.js conventions.
- Handle invalid inputs and empty states.
- Ensure there are no console errors.
- Ensure the application builds successfully.
10. README Documentation
Create a comprehensive README.md containing:
1. Project title and overview.
2. Key features.
3. Screenshots section.
4. Technologies used.
5. Project folder structure.
6. Installation instructions.
7. Local development instructions.
8. Production build instructions.
9. Sales dataset explanation.
10. Chart implementation explanation.
11. Future improvements.
12. GitHub repository link.
Include the following setup commands:
git clone <repository-url>
cd sales-analytics-dashboard
npm install
npm run dev
For production:
npm run build
npm start
11. GitHub Requirements
Create a new public GitHub repository.
Suggested repository name:
sales-analytics-dashboard
Follow these steps:
1. Initialize Git.
2. Create meaningful commits.
3. Push the complete project to GitHub.
4. Ensure AGENTS.md and README.md are included.
5. Verify that the repository contains the complete source code.
Do not expose secrets, API keys, or environment credentials.
12. Implementation Workflow
Follow this development sequence:
Phase 1: Project Setup
- Initialize Next.js 15.
- Configure TypeScript and Tailwind CSS.
- Install Recharts and Lucide React.
- Configure the project structure.
Phase 2: Data Architecture
- Define TypeScript interfaces.
- Create mock sales datasets for 2022, 2023, and 2024.
- Create reusable data utility functions.
Phase 3: Atomic Components
- Build atoms.
- Build molecules.
- Build organisms.
- Build dashboard template.
Phase 4: Dashboard Development
- Create the dashboard route.
- Integrate summary cards.
- Implement year selection.
- Implement chart switching.
- Implement sales threshold filtering.
Phase 5: Responsive Design
- Optimize desktop layout.
- Implement tablet and mobile layouts.
- Check accessibility and usability.
Phase 6: Testing and Documentation
- Test all three years.
- Test all chart types.
- Test threshold filtering.
- Run ESLint.
- Run production build.
- Complete README.md.
Phase 7: GitHub Deployment
- Initialize repository.
- Commit changes.
- Push to GitHub.
- Verify the repository.
13. Definition of Done
The project is complete when:
- Next.js 15 and TypeScript are configured.
- Tailwind CSS is working.
- Atomic Design architecture is implemented.
- Dashboard route is available.
- Sales datasets exist for 2022, 2023, and 2024.
- Year selection works.
- Revenue statistics calculate dynamically.
- Bar chart works.
- Line chart works.
- Pie chart works.
- Chart switching works.
- Custom threshold filtering works.
- Dashboard is responsive.
- README.md is complete.
- AGENTS.md is included.
- Production build succeeds.
- GitHub repository is created and updated.
14. Instructions for AI Coding Agents
Before implementing any feature:
1. Read this AGENTS.md file.
2. Understand the existing project structure.
3. Inspect existing components before creating new ones.
4. Follow the established architecture.
5. Avoid unnecessary file modifications.
6. Do not overwrite working functionality.
7. Implement features incrementally.
8. Test changes before considering a task complete.
9. Keep documentation updated.
Primary Objective: Build a clean, professional, fully functional Sales Analytics Dashboard that demonstrates good Next.js development practices, reusable component architecture, and interactive data visualization.

give me some prompts for complete this project and burn less token