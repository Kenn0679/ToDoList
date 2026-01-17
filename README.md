# React Router Template

A modern, production-ready React application template built with React Router v7, TypeScript, Vite, ESLint, and Prettier. This template provides a solid foundation for building scalable React applications with proper tooling and best practices.

## Features

- ⚡️ **React Router v7** - Full-stack React framework with file-based routing
- ⚛️ **React 19** - Latest React with concurrent features
- 🔷 **TypeScript** - Type-safe code with strict mode enabled
- ⚡ **Vite** - Lightning-fast HMR and optimized builds
- 🎨 **Tailwind CSS v4** - Utility-first CSS framework
- 📏 **ESLint** - Code linting with React Hooks and TypeScript rules
- 💅 **Prettier** - Opinionated code formatting
- 🔧 **TypeScript Path Aliases** - Clean imports with `~/` prefix

## Prerequisites

- Node.js 18+ or higher
- npm, yarn, or pnpm package manager

## Getting Started

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd todolist

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### Development

Start the development server with hot module replacement:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
# or
yarn build
```

This will:

1. Type-check your code
2. Build the client and server bundles
3. Output optimized files to the `build/` directory

### Production Server

Start the production server:

```bash
npm run start
# or
yarn start
```

## Project Structure

```
ToDoList/
├── app/                    # Application source code
│   ├── routes/            # Route components
│   │   └── home.tsx       # Home route
│   ├── welcome/           # Welcome component
│   ├── app.css            # Global styles
│   ├── root.tsx           # Root layout component
│   └── routes.ts          # Route configuration
├── build/                 # Production build output
├── public/                # Static assets
├── .prettierrc            # Prettier configuration
├── eslint.config.js       # ESLint configuration
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
├── react-router.config.ts # React Router configuration
└── package.json           # Dependencies and scripts
```

## Available Scripts

| Script                 | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start development server         |
| `npm run build`        | Build for production             |
| `npm run start`        | Start production server          |
| `npm run typecheck`    | Run TypeScript type checking     |
| `npm run lint`         | Check code for linting errors    |
| `npm run lint:fix`     | Fix linting errors automatically |
| `npm run prettier`     | Check code formatting            |
| `npm run prettier:fix` | Format code with Prettier        |

## ESLint Configuration

This template uses ESLint with the following plugins:

- **@eslint/js** - Core JavaScript rules
- **typescript-eslint** - TypeScript-specific linting
- **eslint-plugin-react-hooks** - React Hooks rules
- **eslint-plugin-react-refresh** - React Fast Refresh compatibility

Configuration file: [eslint.config.js](eslint.config.js)

### Running ESLint

```bash
# Check for linting errors
npm run lint

# Automatically fix fixable errors
npm run lint:fix
```

## Prettier Configuration

Prettier is configured with the following settings:

- **Semi-colons**: Enabled
- **Single quotes**: Enabled (including JSX)
- **Tab width**: 2 spaces
- **Print width**: 120 characters
- **Trailing commas**: None
- **Arrow parens**: Always

Configuration file: [.prettierrc](.prettierrc)

### Running Prettier

```bash
# Check formatting
npm run prettier

# Fix formatting
npm run prettier:fix
```

## TypeScript Configuration

This template uses strict TypeScript settings for maximum type safety:

- **Strict mode**: Enabled
- **Module resolution**: Bundler
- **JSX**: react-jsx
- **Path aliases**: `~/` maps to `./app/`

See [tsconfig.json](tsconfig.json) for full configuration.

## Adding New Routes

React Router v7 uses file-based routing. To add a new route:

1. Create a new file in `app/routes/`:

   ```tsx
   // app/routes/about.tsx
   export default function About() {
     return <h1>About Page</h1>;
   }
   ```

2. The route will be automatically available at `/about`

Learn more in the [React Router documentation](https://reactrouter.com/).

## Styling

This template uses Tailwind CSS v4. Add utility classes directly to your components:

```tsx
export default function Component() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold text-blue-600">Hello World</h1>
    </div>
  );
}
```

## Best Practices

### Code Quality

- Run `npm run lint` before committing
- Run `npm run prettier:fix` to ensure consistent formatting
- Run `npm run typecheck` to catch type errors

### Recommended VS Code Extensions

- **ESLint** - Real-time linting feedback
- **Prettier - Code formatter** - Automatic formatting on save
- **Tailwind CSS IntelliSense** - Tailwind class autocomplete

### VS Code Settings

Add to `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  }
}
```

## Docker Support

This template includes a Dockerfile for containerized deployment:

```bash
# Build the Docker image
docker build -t todolist-app .

# Run the container
docker run -p 3000:3000 todolist-app
```

## Learn More

- [React Router Documentation](https://reactrouter.com/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [ESLint Documentation](https://eslint.org/)
- [Prettier Documentation](https://prettier.io/)

## Contributing

Contributions are welcome! Please follow the existing code style and run linting/formatting before submitting pull requests.

## License

MIT
