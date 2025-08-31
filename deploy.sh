#!/bin/bash
cd /home/ubuntu/react-app
git pull origin main
sudo docker-compose up -d --build
