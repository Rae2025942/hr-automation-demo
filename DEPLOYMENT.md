# Deployment Guide

This guide will help you deploy the HR Automation Demo to Vercel.

## Option 1: Deploy via Vercel CLI (Recommended)

### Prerequisites
- Vercel account (free at https://vercel.com)
- GitHub account (free at https://github.com)

### Steps

1. **Create GitHub Repository**
   - Go to https://github.com/new
   - Repository name: `hr-automation-demo`
   - Make it public (or private, your choice)
   - Don't initialize with README (we already have one)
   - Click "Create repository"

2. **Push to GitHub**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/hr-automation-demo.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy to Vercel**
   ```bash
   npx vercel --prod
   ```
   - Follow the prompts to login
   - Link your project
   - Deploy!

## Option 2: Deploy via Vercel Web Interface

1. **Push to GitHub** (same as Option 1, step 2)

2. **Import to Vercel**
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Select your `hr-automation-demo` repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

## Configuration

The project is already configured with:
- `vercel.json` for proper routing
- Build command: `npm run build`
- Output directory: `dist`

## After Deployment

Your site will be available at:
- `https://hr-automation-demo.vercel.app` (or your custom domain)

All routes (/, /ai-assistant, /whatsapp, /alerts, /dashboard) will work correctly.

