# Monday.com Business Intelligence Agent — Skylark Drones

A full-stack, conversational Business Intelligence AI Agent engineered for Skylark Drones founders and executives to query messy business data across **Monday.com Deals** and **Work Orders** boards.

---

## 🌟 Features Overview

1. **Conversational Founder BI Interface**:
   - Responds to natural language queries across sales pipeline, revenue collection, sector performance, and operational work order statuses.
   - Generates interactive **Recharts visualizations** (Bar charts, Pie charts), **dynamic KPI summary tiles**, and **filterable raw data tables**.
   - Asks smart clarifying questions when queries are ambiguous (e.g., distinguishing between Renewables and Powerline sectors).

2. **Monday.com Dual Integration Engine**:
   - **Live GraphQL API Mode**: Connects directly to Monday.com `https://api.monday.com/v2` using API Token and Board IDs.
   - **Embedded Dataset Fallback**: Instant offline/demo testing mode loaded with 346 deals and 176 work orders directly extracted from `Deal funnel Data.xlsx` and `Work_Order_Tracker Data.xlsx`.

3. **Data Resilience & Health Audit Center**:
   - Normalizes messy dates into standard ISO format (`YYYY-MM-DD`).
   - Standardizes unaligned sector names (e.g. "Renewable" $\rightarrow$ "Renewables").
   - Disambiguates Pre-tax (`Excl of GST`) and Post-tax (`Incl of GST`) financial metrics.
   - Displays real-time data health scores and missing field caveats.

4. **Executive Leadership Update Builder**:
   - Synthesizes commercial pipeline stats, operational execution rates, and outstanding accounts receivable risks into a one-click executive report.

5. **Integrated Decision Log**:
   - Built-in viewer for the official 2-page `DECISION_LOG.md`.

---

## 🚀 Quick Setup & Local Execution

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation & Run Commands
```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Open browser at http://localhost:3000
```

### Production Build
```bash
# Build production bundle
npm run build

# Preview build locally
npm run preview
```

---

## 📋 Monday.com Board Configuration Guide

To import the sample data into Monday.com:

1. Log into your Monday.com workspace and create two separate boards:
   - **Board 1**: `Deals Funnel` (Import `Deal funnel Data.xlsx` sheet `Deal tracker`)
   - **Board 2**: `Work Order Tracker` (Import `Work_Order_Tracker Data.xlsx` sheet `work order tracker`)
2. In the app header, click **Configure API**.
3. Toggle **Integration Mode** to **Live Monday.com GraphQL API**.
4. Enter your Monday.com **API Token** and **Board IDs**.
5. Click **Save & Reload Boards**.

---

## 📂 Project Architecture

```
skylark/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx               # Header navigation & Monday API status pill
│   │   ├── ChatAgent.jsx            # Conversational BI interface & Recharts renderer
│   │   ├── DataQualityCenter.jsx    # Data resilience & dataset audit center
│   │   ├── LeadershipReport.jsx     # Executive leadership update builder
│   │   ├── DecisionLogView.jsx      # In-app Decision Log viewer
│   │   └── MondayConfigModal.jsx    # Monday API credentials modal
│   ├── services/
│   │   ├── mondayApi.js             # Monday.com GraphQL client & fallback engine
│   │   ├── dataResilience.js        # Data cleaner, date format standardizer & health auditor
│   │   └── biAgentEngine.js         # Intent parser, query router & response builder
│   ├── data/
│   │   ├── deals.json               # Cleaned dataset (346 deals)
│   │   └── work_orders.json         # Cleaned dataset (176 work orders)
│   ├── index.css                    # Dark glassmorphism design system
│   ├── App.jsx                      # Main app container & routing
│   └── main.jsx                     # React DOM root
├── DECISION_LOG.md                  # Official 2-page decision log deliverable
├── README.md                        # Documentation & setup guide
├── package.json
└── vite.config.js
```
