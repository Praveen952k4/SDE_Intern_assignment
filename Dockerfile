# Stage 1: Use an official Node.js runtime as a parent image
FROM node:20


# Stage 2: Set the working directory inside the container
WORKDIR /usr/src/app

# Stage 3: Copy package.json and package-lock.json to leverage Docker layer caching
COPY package*.json ./

# Stage 4: Install app dependencies
RUN npm install

# Stage 5: Copy the rest of your application's source code
COPY . .

# Stage 6: Build the TypeScript source code into JavaScript
RUN npm run build

# Stage 7: Expose the port that the app will run on
EXPOSE 3000

# Stage 8: Define the command to run the application when the container starts
CMD [ "node", "dist/main" ]