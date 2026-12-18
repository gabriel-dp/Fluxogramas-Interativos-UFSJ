FROM node:20

WORKDIR /app

COPY ./package.json ./package-lock.json /
COPY ./prisma/schema.prisma /prisma/schema.prisma

RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
