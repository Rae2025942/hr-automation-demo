# Quick Start Guide

## 🚀 Getting Started in 3 Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:5173`
   - The app will automatically reload on file changes

## 📱 Pages Overview

- **Landing Page** (`/`) - Main entry point with feature overview
- **AI Assistant** (`/ai-assistant`) - Interactive chat interface
- **WhatsApp** (`/whatsapp`) - WhatsApp automation preview
- **Alerts** (`/alerts`) - Smart alerts dashboard
- **Dashboard** (`/dashboard`) - HR dashboard overview

## 🎬 For Screen Recording

1. Start the dev server: `npm run dev`
2. Open `http://localhost:5173` in your browser
3. Use the navigation to move between pages
4. All interactions are client-side only (no backend needed)
5. Perfect for demo presentations!

## 🎨 Customization

All mock data is in the page components. To customize:
- Edit `src/pages/*.jsx` files to change content
- Modify `tailwind.config.js` for color themes
- Update `src/index.css` for global styles

## 📦 Build for Production

```bash
npm run build
```

Built files will be in the `dist` directory, ready for deployment.

