# v4 Pipe Project

This repository contains a scaffolded [Next.js](https://nextjs.org/) application built
with TypeScript. It provides starter pages for the home, inventory, projects, and retail
sections along with an example API route.

## Getting Started

1. Install dependencies

   ```bash
   npm install
   ```

2. Run the development server

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) with your browser to see the
   application.

3. Lint the project

   ```bash
   npm run lint
   ```

4. Build for production

   ```bash
   npm run build
   npm start
   ```

## API Routes

An example API route is available at `/api/status`, which returns a JSON payload with a
status indicator and timestamp.

## Tooling

- **TypeScript** for static typing
- **ESLint** and **Prettier** for linting and formatting
- **GitHub Actions** workflow for CI linting and builds
- **Dockerfile** for container-based execution

## Docker

To run the app in a Docker container:

```bash
docker build -t v4-pipe-project .
docker run -p 3000:3000 v4-pipe-project
```

The application will be available at http://localhost:3000.
