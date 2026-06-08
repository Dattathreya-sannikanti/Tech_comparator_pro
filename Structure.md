# TechComparator Pro - Project Structure

React_Project/
│
├── public/                # Static assets (favicon, manifest, etc.)
│   └── background.png     # Global abstract technology background
│
├── src/                   # Main source code directory
│   │
│   ├── assets/            # Global images, icons, fonts
│   │
│   ├── components/        # Reusable UI components
│   │   └── Navbar/
│   │       ├── index.jsx  # Navigation bar component (header)
│   │       └── index.css  # Navbar styles
│   │
│   ├── context/           # Global State Management
│   │   └── UserContext.jsx # Context for compare tray and history
│   │
│   ├── data/              # Static Datasets
│   │   └── mobiles.json   # Mobile device database (2025-2026 models)
│   │
│   ├── pages/             # Route Pages
│   │   ├── Dashboard/     # Main Homepage/Dashboard
│   │   │   ├── index.jsx  # Dashboard layout and logic (body)
│   │   │   └── index.css  # Dashboard specific styles (glassmorphism)
│   │   │
│   │   ├── Arena/         # Head-to-Head Comparison Page
│   │   │   ├── index.jsx  # Arena layout, radar charts, and comparison logic
│   │   │   └── index.css  # Arena specific styles
│   │   │
│   │   └── Library/       # Saved Comparisons / History Page
│   │       ├── index.jsx  # Library layout
│   │       └── index.css  # Library specific styles
│   │
│   ├── utils/             # Helper Functions
│   │   └── scoring.js     # Algorithms for PV Ratio and winners
│   │
│   ├── App.jsx            # Main App Routing (React Router setup)
│   ├── index.css          # Global Styles & Theme Variables (Background Image)
│   └── main.jsx           # React Entry Point
│
├── package.json           # Project dependencies and scripts
└── tailwind.config.js     # Tailwind CSS configuration
