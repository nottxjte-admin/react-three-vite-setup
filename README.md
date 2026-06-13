# React + Three.js Project

This project has been initialized with Vite, React, and Three.js (`@react-three/fiber` and `@react-three/drei`).

## Structure

- `src/components/canvas/`: Contains 3D components and scenes (WebGL rendering).
- `src/components/ui/`: Contains standard DOM-based React components (overlays, UI elements).
- `src/hooks/`: Custom React hooks.
- `src/utils/`: Utility functions and constants.

## Commands

- `npm run dev`: Start the development server.
- `npm run build`: Build for production.
- `npm run lint`: Lint the codebase.

## Note on Build
In the current development environment, `vite build` using the oxc minifier may timeout when compiling the large Three.js codebase. If you encounter this, either allocate more resources, increase the timeout, or disable the minifier in `vite.config.js`.
