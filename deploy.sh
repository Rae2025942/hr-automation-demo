#!/bin/bash

# HR Automation Demo - Deployment Script
# This script helps deploy the project to Vercel

set -e

echo "🚀 HR Automation Demo - Deployment Script"
echo "=========================================="
echo ""

# Check if Git is initialized
if [ ! -d ".git" ]; then
    echo "❌ Git is not initialized. Please run 'git init' first."
    exit 1
fi

# Check if there are uncommitted changes
if [ -n "$(git status --porcelain)" ]; then
    echo "⚠️  There are uncommitted changes. Committing them..."
    git add .
    git commit -m "Prepare for deployment"
fi

echo "✅ Git repository is ready"
echo ""

# Check for GitHub remote
if ! git remote | grep -q origin; then
    echo "📦 GitHub Repository Setup"
    echo "=========================="
    echo ""
    echo "Please create a GitHub repository first:"
    echo "1. Go to https://github.com/new"
    echo "2. Repository name: hr-automation-demo"
    echo "3. Make it public (or private)"
    echo "4. Don't initialize with README"
    echo "5. Click 'Create repository'"
    echo ""
    read -p "Enter your GitHub repository URL (e.g., https://github.com/username/hr-automation-demo.git): " GITHUB_URL
    
    if [ -z "$GITHUB_URL" ]; then
        echo "❌ GitHub URL is required. Exiting."
        exit 1
    fi
    
    git remote add origin "$GITHUB_URL"
    echo "✅ GitHub remote added"
fi

# Push to GitHub
echo ""
echo "📤 Pushing to GitHub..."
git branch -M main
git push -u origin main || {
    echo "❌ Failed to push to GitHub. Please check your credentials."
    echo "You may need to:"
    echo "1. Set up GitHub authentication (gh auth login)"
    echo "2. Or use a personal access token"
    exit 1
}
echo "✅ Pushed to GitHub successfully"
echo ""

# Deploy to Vercel
echo "🚀 Deploying to Vercel..."
echo ""
echo "You will be prompted to:"
echo "1. Login to Vercel (if not already logged in)"
echo "2. Link your project"
echo "3. Confirm deployment settings"
echo ""

npx vercel --prod || {
    echo "❌ Deployment failed. Please check the error messages above."
    echo ""
    echo "Alternative: Deploy via Vercel web interface:"
    echo "1. Go to https://vercel.com/new"
    echo "2. Import your GitHub repository"
    echo "3. Click 'Deploy'"
    exit 1
}

echo ""
echo "✅ Deployment complete!"
echo ""
echo "Your site should be available at the URL shown above."
echo "Example: https://hr-automation-demo.vercel.app"

