#!/bin/bash
# Quick save script for your project

echo "🔄 Saving all changes..."

# Add all changes
git add .

# Get current timestamp
timestamp=$(date '+%Y-%m-%d %H:%M:%S')

# Commit with timestamp or custom message
if [ "$1" ]; then
    git commit -m "$1"
    echo "✅ Committed with message: $1"
else
    git commit -m "Auto-save: $timestamp"
    echo "✅ Auto-committed at $timestamp"
fi

# Push to GitHub
echo "🚀 Pushing to GitHub..."
git push origin main

if [ $? -eq 0 ]; then
    echo "✅ Successfully synced to GitHub!"
    echo "🌐 View at: https://github.com/gsmappske/azulo-apps-2025.1"
else
    echo "❌ Failed to push to GitHub"
fi