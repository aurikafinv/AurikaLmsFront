# FROM node:20 AS build-frontend

# # Workdir directly project folder me
# WORKDIR /app

# # Package files copy karo
# COPY package*.json ./

# # Dependencies install karo
# RUN npm install

# # Baaki source code copy karo
# COPY . ./

# # Build karo
# RUN npx react-scripts build

# # Serve ke liye minimal image
# FROM nginx:alpine
# COPY --from=build-frontend /app/build /usr/share/nginx/html
# EXPOSE 80
# CMD ["nginx", "-g", "daemon off;"]



# Node.js base image
FROM node:18

# Workdir set karo
WORKDIR /app

# Package.json copy karo aur install karo
COPY package*.json ./
RUN npm install

# Baaki source code copy karo
COPY . .

# React dev server ka port expose karo
EXPOSE 3000

# Container start hote hi npm start chalega
CMD ["npm", "start"]

