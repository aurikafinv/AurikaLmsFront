#!/bin/bash
cd /home/ubuntu/PeDayLMS
git pull origin main
docker rm -f peday-frontend
docker build -t peday-frontend .
docker run -d -p 5000:5000 --name peday-frontend peday-frontend
echo "✅ Frontend redeployed successfully!"
