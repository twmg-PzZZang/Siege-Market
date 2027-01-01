# Use Node.js 24 as the base image
FROM node:24

# Set the working directory inside the container
WORKDIR /app

# Copy package files first
COPY package*.json ./

# Install project dependencies
RUN npm install

# Copy the rest of the backend files
COPY . .

# Expose the API port
EXPOSE 3000

# Start the API
CMD ["npm", "start"]