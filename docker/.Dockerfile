ARG NODE_VERSION=20-alpine

# –––––––––––––––– build ––––––––––––––––

FROM node:${NODE_VERSION} AS build

WORKDIR /workspace

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile --production=false

COPY tsconfig.json ./

ARG APP_PATH='./'
COPY ${APP_PATH} ${APP_PATH}

RUN yarn build

# –––––––––––––––– runtime ––––––––––––––––

FROM node:${NODE_VERSION} AS runtime
WORKDIR /app

ARG APP_PATH='./'
COPY --from=build /workspace/${APP_PATH} ./dist
COPY --from=build /workspace/node_modules ./node_modules

ENV PORT=4000
EXPOSE ${PORT}
CMD ["node", "dist/main.js"]