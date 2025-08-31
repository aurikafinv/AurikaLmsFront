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


# Step 1: Build React app
FROM node:20 AS build-frontend

WORKDIR /app

# Copy only package files first (cache optimization)
COPY package*.json ./

# Clean cache + install dependencies (show logs)
RUN npm cache clean --force \
    && npm install --no-audit --progress=true --loglevel=info

# Copy source code
COPY . .

# Build React app (sirf ek bar)
# RUN npm run build
RUN NODE_OPTIONS="--max-old-space-size=2048" npm run build


# Step 2: Serve with Nginx
FROM nginx:stable-alpine

# Copy build output
COPY --from=build-frontend /app/build /usr/share/nginx/html

# Nginx default config replace karna ho to yaha copy kar sakte ho
# COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]




# # Development ke liye
# FROM node:20

# WORKDIR /app

# # Package files copy karo
# COPY package*.json ./

# # Dependencies install karo
# RUN npm install

# # Source code copy karo
# COPY . .

# # React dev server expose karega port 3000
# EXPOSE 3000

# # Development server run karega
# CMD ["npm", "start"]
