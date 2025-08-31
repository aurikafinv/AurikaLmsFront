# Node base image use karo
FROM node:18

# app directory create karo
WORKDIR /usr/src/app

# package.json copy karo
COPY package*.json ./

# dependencies install karo
RUN npm install

# baaki code copy karo
COPY . .

# app expose port (default CRA 3000)
EXPOSE 3000

# hamesha npm start run karega
CMD ["npm", "start"]
