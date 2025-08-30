# # -------- Build Frontend --------
# FROM node:20 AS build-frontend
# WORKDIR /app/frontend
# COPY frontend/package*.json ./
# RUN npm install
# COPY frontend/ ./
# RUN npm run build

# # -------- Backend --------
# FROM node:20
# WORKDIR /app/backend
# COPY backend/package*.json ./
# RUN npm install
# COPY backend/ ./

# # Copy frontend build into backend public folder
# COPY --from=build-frontend /app/frontend/build /app/backend/build

# EXPOSE 5000
# CMD ["node", "serve.js"]


# -------- Build Frontend --------
FROM node:20 AS build-frontend
WORKDIR /app/frontend
COPY package*.json ./        
RUN npm install
COPY . ./                    
RUN npm run build

# -------- Backend --------
FROM node:20
WORKDIR /app/backend
COPY server.js ./            
COPY package*.json ./       
RUN npm install

# Copy frontend build into backend public folder
COPY --from=build-frontend /app/frontend/build /app/backend/build

EXPOSE 5000
CMD ["node", "server.js"]
