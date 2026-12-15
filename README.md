![Decoration](./src/assets/images/recipedia-pattern.svg)

# Recipedia Frontend

The modern user interface for Recipedia, built with the latest web technologies to ensure a smooth, accessible, and beautiful user experience.

![Logo](./src/assets/images/recipedia-logo.svg)

## Key Features

- **Modern UI/UX:** Built with Shadcn UI (Radix Primitives) and Tailwind CSS v4 for a polished look.
- **Data Visualization:** Interactive charts using Recharts and recipe ingredient tables.
- **Utilities:** Export recipes to PDF or Image.
- **Robust Forms:** Type-safe form handling with React Hook Form and Zod validation.
- **Responsive:** Fully optimized for mobile, tablet, and desktop devices.

## Demo

- Live: https://recipedia-frontend-omega.vercel.app/

![Screenshot 0](./docs/screenshot-1.png)
![Screenshot 1](./docs/screenshot-2.png)
![Screenshot 2](./docs/screenshot-3.png)
![Screenshot 3](./docs/screenshot-4.png)
![Screenshot 4](./docs/screenshot-5.png)
![Screenshot 5](./docs/screenshot-6.png)
![Screenshot 6](./docs/screenshot-7.png)

## Tech Stack

### Core

![React 19](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

### Routing

![React Router DOM](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white)

### Styling

![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

### UI Components

![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radixui&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide_React-f66f6f?style=for-the-badge&logo=lucide&logoColor=white)

### HTTP Client

![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

### Utilities

![DiceBear](https://img.shields.io/badge/DiceBear-3284c8?style=for-the-badge&logo=dicebear&logoColor=white)

## Use Case Diagram

![Use Case 01](./docs/usecase-01.png)
![Use Case 02](./docs/usecase-02.png)

## Installation

### Clone repo

```bash
git clone https://github.com/hquangthinh13/recipedia-frontend.git

cd project
```

### Install dependencies

```bash
npm install
```

## Environment Variables

```env
VITE_API_URL=http://localhost:5001
```

Set `VITE_API_URL` to the backend origin. Local development defaults to
`http://localhost:5001` when the variable is unset. Start the backend before
loading the frontend, and restart Vite after changing the variable.

## Run Project

### Development

```bash
npm run dev
```

### Production

```bash
npm run build
npm run preview
```

## Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the app for production to the `dist` folder.
- `npm run preview`: Locally preview the production build.
- `npm run lint`: Runs ESLint to check for code quality.
- `npm test`: Runs recipe and session contract tests against a loopback HTTP fixture.

## Source layout

| Directory | What belongs there |
| --- | --- |
| `src/app/` | Root composition, the router, and global provider registration. `src/main.jsx` mounts the application and imports the global stylesheet. |
| `src/pages/` | Route entry points named `*-page.jsx`. Group routes by domain and compose feature components here. The home route combines multiple domains and sits at the root. |
| `src/components/layouts/` | Application shell, navigation, and shared page layouts. Layouts can compose feature UI and use session state. |
| `src/components/common/` | Domain-independent application components such as the loading screen and scroll-to-top button. |
| `src/components/ui/` | shadcn primitives and generic design-system components. Keep imports within the shared layer. |
| `src/features/<domain>/` | Domain implementations. Use `api/` for requests, `components/` for UI, `constants/` for static data, `hooks/` for hooks, `providers/` for context providers, `schemas/` for validation, `stores/` for client state, and `utils/` for transformations. Create directories as needed. |
| `src/lib/` | Shared infrastructure and generic utilities, including the Axios client, date formatter, and shadcn `cn()` helper. |
| `src/assets/` and `src/styles/` | Media assets and global styles. The playlist lives in the music feature and imports its media from `assets/`. |

Use kebab-case for source paths, PascalCase for React components, and camelCase for functions. Use `use-*.js` for hooks, `*-provider.jsx` for providers, and `*-schema.js` for schemas. Keep the existing TSX shadcn primitives and `@/components/ui` and `@/lib/utils` aliases. The `@/hooks` alias points to domain-independent hooks.

App composition can use pages, layouts, features, and shared modules. Pages and layouts compose features. Features can use shared modules and direct, intentional feature interfaces such as `useAuth`. Keep app and route imports out of features. Keep domain dependencies out of shared components and libraries. The recipe detail route supplies its timer navbar so the recipe view can display it after data loads without importing the layout.

ESLint checks JavaScript and JSX. Vite builds the JavaScript routes and TypeScript UI primitives. The project currently has no standalone type-check script.

## Deployment

![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

![Decoration](./src/assets/images/recipedia-pattern.svg)
