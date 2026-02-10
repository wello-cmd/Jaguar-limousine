#!/bin/bash
echo "Starting GitHub upload process..."

# Initialize git repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit for Jaguar Limousine project"

# Rename branch to main
git branch -M main

# Add remote origin
git remote add origin https://github.com/wello-cmd/Jaguar-limousine.git

# Push to remote
echo "Pushing to GitHub..."
git push -u origin main

echo "Upload complete!"
