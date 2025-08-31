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




# Step 1: Use Node image for building frontend
FROM node:20 AS build-frontend

WORKDIR /app

# Copy package.json files
COPY package*.json ./

# Clean npm cache + install dependencies with progress
RUN npm cache clean --force \
    && npm install --no-audit --progress=true --loglevel=info

# Copy all project files
COPY . .

# Build React app
RUN npm run build


# # Build karo
RUN npx react-scripts build

# Step 2: Nginx to serve the build
FROM nginx:stable-alpine
COPY --from=build-frontend /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
