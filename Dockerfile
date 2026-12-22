FROM node:26

WORKDIR /app

COPY . .

RUN npm install 

EXPOSE 3000

ENTRYPOINT [ "npm", "start" ]