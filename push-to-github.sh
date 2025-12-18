#!/bin/bash

# Script to push code to GitHub
# Run this from your terminal: bash push-to-github.sh

cd "/Users/mota/Library/CloudStorage/OneDrive-HigherEducationCommission/cv updater"

echo "📦 Pushing code to GitHub..."
echo ""

# Try HTTPS first
echo "Attempting HTTPS push..."
git push origin main

# If HTTPS fails, try with SSL verification disabled (temporary)
if [ $? -ne 0 ]; then
    echo ""
    echo "⚠️  HTTPS push failed. Trying alternative methods..."
    echo ""
    
    # Option 1: Use SSH (if SSH keys are set up)
    echo "Option 1: Switching to SSH..."
    git remote set-url origin git@github.com:Asher-svg/cv-optimizer.git
    git push origin main
    
    # If SSH also fails, provide instructions
    if [ $? -ne 0 ]; then
        echo ""
        echo "❌ Automatic push failed. Please push manually:"
        echo ""
        echo "Method 1 - Use GitHub Desktop:"
        echo "  1. Open GitHub Desktop"
        echo "  2. Select this repository"
        echo "  3. Click 'Push origin'"
        echo ""
        echo "Method 2 - Use Terminal with SSH:"
        echo "  1. Set up SSH keys: https://docs.github.com/en/authentication/connecting-to-github-with-ssh"
        echo "  2. Run: git remote set-url origin git@github.com:Asher-svg/cv-optimizer.git"
        echo "  3. Run: git push origin main"
        echo ""
        echo "Method 3 - Use Terminal with Personal Access Token:"
        echo "  1. Create token: https://github.com/settings/tokens"
        echo "  2. Run: git push https://YOUR_TOKEN@github.com/Asher-svg/cv-optimizer.git main"
    fi
fi

echo ""
echo "✅ Done! Check your repository at: https://github.com/Asher-svg/cv-optimizer"

