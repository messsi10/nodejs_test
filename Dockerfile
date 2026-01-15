FROM node:22-alpine

WORKDIR /usr/src/app

# Install PM2 globally
RUN npm install -g pm2

COPY package*.json ./

RUN npm install

COPY . .

# Create logs directory for PM2
RUN mkdir -p logs

EXPOSE 3000

# Use PM2 to run the application
CMD ["pm2-runtime", "start", "ecosystem.config.js"]