FROM node:22-slim

WORKDIR /usr/app

COPY ./src /usr/app/

RUN npm install

EXPOSE 8080
CMD [ "npm", "start" ]