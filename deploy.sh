#!/bin/bash
cd /home/ubuntu/PeDayLMS
git pull origin main

# Purana container delete
docker rm -f peday-frontend

# Rebuild and run
docker build -t peday-frontend .
docker run -d -p 3000:3000 --name peday-frontend peday-frontend

echo "✅ Frontend redeployed successfully with npm start!"
