# Ad Free Typing

[Ad Free Typing](https://adfreetyping.netlify.app/) is a typing practice app based on [keybr.com](https://www.keybr.com/), my favorite typing practice site.

## Technology Used

- **TypeScript and React**, built with [Vite](https://vite.dev/guide/) and tested with [Vitest](https://vitest.dev/guide/)
- **Redux Toolkit** for state management
- **Faker** for text generation
- **Ionicons** for icons
- **React Bootstrap** for the progress bar and dropdowns
- **localStorage** for saved rounds and settings

## Running with Docker

The app is run, tested and built in Docker, so Node.js and npm are not needed on your machine.

### Prerequisites

- Git
- Docker, installed and running
- Port 3000 free

The commands below are for a macOS or Linux shell, run from the project folder.

### Clone the project

```bash
git clone https://github.com/jstephensdev/ad-free-typing.git
cd ad-free-typing
```

### Build the image

```bash
docker build -t adfreetyping .
```

### Run the app

```bash
docker run --rm -it -p 3000:3000 adfreetyping
```

Open http://localhost:3000. Press Ctrl+C to stop the app and remove the container.

### Run the app with live updates

Use this instead when editing the code. It runs in the background and shares the `src` folder with the container.

```bash
docker run -d --name adfreetyping-dev -p 3000:3000 -e CHOKIDAR_USEPOLLING=true -v "$PWD/src:/app/src" adfreetyping
```

Open http://localhost:3000. The first load is ready once the logs show `ready in`:

```bash
docker logs adfreetyping-dev
```

Changes saved under `src` appear in the running app.

### Run the tests

```bash
docker run --rm --entrypoint npm adfreetyping test
```

### Check the code with ESLint

```bash
docker run --rm --entrypoint npm adfreetyping run lint
```

### Run the production build

```bash
docker run --rm --entrypoint npm adfreetyping run build
```

This runs ESLint and the type check, then builds the app. The output is discarded when the container exits.

The image starts with `npm start`, so `--entrypoint npm` is needed to run any other npm script.

### Rebuild after changes

Only `src` is shared with the running container. After switching branches or changing files outside `src`, remove the container, rebuild the image and start it again. The tests and production build use the image, so rebuild before running them too.

```bash
docker rm -f adfreetyping-dev
docker build -t adfreetyping .
docker run -d --name adfreetyping-dev -p 3000:3000 -e CHOKIDAR_USEPOLLING=true -v "$PWD/src:/app/src" adfreetyping
```

### Stop and remove the container

```bash
docker stop adfreetyping-dev
docker rm adfreetyping-dev
```

### Helpful Docker commands

```bash
docker image list
docker ps
```

## Completed Features

- On-screen keyboard that highlights the key being pressed
- Duration, WPM, accuracy and error rate for each round
- Text generation with Faker
- Six text modes: Words, Numbers, Lorem Ipsum Sentences, Alphanumeric, Phrases and Easy Phrases
- Recent rounds saved in localStorage, with date and time
- Sorting recent rounds by accuracy or WPM
- Clearing all saved rounds
- Client-side routing with Redux
- Dockerfile and Docker instructions

## Incomplete Features

- Database connection (MySQL or PostgreSQL)

## Known Bugs

- The timer takes a second to catch up after the page has been hidden
- A key stays highlighted if you switch windows while holding it

## Resources

### Key press detection

- [Create a typing game with React Hooks, useKeyPress and Faker](https://betterprogramming.pub/create-a-typing-game-with-react-hooks-usekeypress-and-faker-28bbc7919820)

### Timer

- [setInterval in React components using Hooks](https://upmostly.com/tutorials/setinterval-in-react-components-using-hooks)

### Text generation

- [Faker on GitHub](https://github.com/faker-js/faker)
- [Faker API](https://fakerjs.dev/api/)

### Icons

- [@reacticons/ionicons](https://www.npmjs.com/package/@reacticons/ionicons)

### State management

- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Redux Essentials, part 1: overview and concepts](https://redux.js.org/tutorials/essentials/part-1-overview-concepts)
- [Redux Essentials, part 2: app structure](https://redux.js.org/tutorials/essentials/part-2-app-structure)
- [Immer](https://immerjs.github.io/immer/), which lets reducers use mutating logic

### Tests

- [Writing tests for Redux](https://redux.js.org/usage/writing-tests)
- [Mocking the window object](https://marek-rozmus.medium.com/mocking-window-object-d316050ae7a5)

### Routing

- [Routing with Redux](https://read.reduxbook.com/markdown/part2/09-routing.html)
- [Routing example on CodeSandbox](https://codesandbox.io/s/4ryppz540)
- [Do you even need a routing library?](https://jamesknelson.com/even-need-routing-library/)
- MDN: [History.pushState()](https://developer.mozilla.org/en-US/docs/Web/API/History/pushState), [History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API) and [Working with the History API](https://developer.mozilla.org/en-US/docs/Web/API/History_API/Working_with_the_History_API)
- [Deploying to Netlify with client-side routing](https://create-react-app.dev/docs/deployment/#netlify)

### Accessibility

- [Accessibility in React](https://reactjs.org/docs/accessibility.html)

### Bootstrap

- [React Bootstrap introduction](https://react-bootstrap.github.io/getting-started/introduction/)
- [Adding Bootstrap to a React app](https://create-react-app.dev/docs/adding-bootstrap)

### TypeScript and React

- [Using TypeScript with React: tutorial and examples](https://blog.logrocket.com/how-use-typescript-react-tutorial-examples/)

### Docker

- [Docker Hub](https://hub.docker.com/search?q=)
- [Example React and nginx Dockerfile](https://github.com/docker/awesome-compose/blob/master/react-nginx/Dockerfile)
- [How to use the official nginx Docker image](https://www.docker.com/blog/how-to-use-the-official-nginx-docker-image/)
