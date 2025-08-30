#!/bin/bash

# Go to project
cd /home/ubuntu/PeDayLMS

# Pull latest code
git pull origin main

# Remove old container
docker-compose down

# Build and run new container
docker-compose up --build -d

echo "✅ Frontend + Backend redeployed successfully!"
