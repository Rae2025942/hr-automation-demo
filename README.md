# HR Automation Platform Demo

A premium, modern demo web application prototype for an HR automation platform featuring AI assistance, WhatsApp automation, smart alerts, and HR dashboard.

## Features

- **Landing Page**: Premium UI with sections for all platform features
- **AI HR Assistant**: Interactive chat interface with example HR questions and responses
- **WhatsApp Automation**: Visual mock of WhatsApp messages with example flows
- **Smart Alerts Dashboard**: Table and card layout with example alerts
- **HR Dashboard**: Overview widgets with employees, requests, events, and tasks

## Tech Stack

- React 18
- Vite
- TailwindCSS
- React Router
- Lucide React (Icons)

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
hr-automation-demo/
├── src/
│   ├── pages/
│   │   ├── LandingPage.jsx      # Landing page with feature sections
│   │   ├── AIAssistant.jsx      # AI HR Assistant chat interface
│   │   ├── WhatsAppAutomation.jsx # WhatsApp automation preview
│   │   ├── SmartAlerts.jsx      # Smart alerts dashboard
│   │   └── HRDashboard.jsx      # HR dashboard overview
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # App entry point
│   └── index.css                # Global styles and Tailwind imports
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Pages

### Landing Page (/)
- Hero section with title and subtitle
- Feature cards for all platform capabilities
- Call-to-action sections
- Navigation to all other pages

### AI HR Assistant (/ai-assistant)
- Chat interface with message history
- Quick action buttons
- Example HR questions and AI responses
- Info cards for key features

### WhatsApp Automation (/whatsapp)
- Visual WhatsApp message mockups
- Example flows: Onboarding, Document Reminders, Leave Requests, Contract Renewal
- Feature highlights

### Smart Alerts (/alerts)
- Statistics cards
- Alerts table with filtering
- Alert cards view
- Severity and status badges

### HR Dashboard (/dashboard)
- Overview widgets (Employees, Pending Requests, Upcoming Events, Completed Tasks)
- Quick statistics
- Recent activities feed
- Quick actions sidebar
- System status indicator

## Customization

All data is static mock data defined in the component files. To customize:

1. Update mock data in respective page components
2. Modify colors in `tailwind.config.js`
3. Update styles in component files or `src/index.css`

## Notes

- This is a demo/prototype with static mock data
- No backend is required
- Perfect for screen recordings and presentations
- All interactions are client-side only

## License

This is a demo project for presentation purposes.

