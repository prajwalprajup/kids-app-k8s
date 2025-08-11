# Use an official Node.js runtime as a parent image.
# Using a specific version ensures that your build is repeatable.
FROM node:14-alpine

# Set the working directory in the container.
# This is where your app's files will live.
WORKDIR /usr/src/app

# Copy package.json and package-lock.json (if available).
# This is done as a separate step to take advantage of Docker's layer caching.
# If these files don't change, Docker won't re-run `npm install`.
COPY package*.json ./

# Install app dependencies.
# We use 'npm install' which is more flexible than 'npm ci' for this case.
RUN npm install --only=production

# Copy the rest of your application's source code.
COPY . .

# Your app runs on port 3000, so you need to expose it.
EXPOSE 3000

# The command to run your application.
CMD [ "node", "server.js" ]
