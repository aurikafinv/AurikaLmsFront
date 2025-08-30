FROM node:20 AS build-frontend

# Workdir directly project folder me
WORKDIR /app

# Package files copy karo
COPY package*.json ./

# Dependencies install karo
RUN npm install

# Baaki source code copy karo
COPY . ./

# Build karo
RUN npx react-scripts build

# Serve ke liye minimal image
FROM nginx:alpine
COPY --from=build-frontend /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
