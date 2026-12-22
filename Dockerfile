FROM node:26

WORKDIR /app

# installed before the rest is copied, so code changes don't reinstall packages
COPY package.json package-lock.json ./

RUN npm ci

COPY . .

EXPOSE 3000

ENTRYPOINT [ "npm", "start" ]
