# Professional Portfolio

A modern, responsive portfolio website showcasing projects, skills, and professional experience.

## Features

- ✨ Modern and clean design
- 📱 Fully responsive layout
- ⚡ Built with React, TypeScript, and Vite
- 🎨 Styled with Tailwind CSS and shadcn/ui components
- 🔍 SEO optimized
- 🎯 Fast performance

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or your preferred package manager

### Installation

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd professional-portfolio

# Step 3: Install dependencies
npm install

# Step 4: Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── assets/          # Images and static files
├── components/      # React components
│   ├── common/      # Reusable components
│   ├── portfolio/   # Portfolio page sections
│   └── ui/          # UI components (shadcn/ui)
├── hooks/           # Custom React hooks
├── lib/             # Utilities and helpers
├── pages/           # Page components
├── styles/          # Global CSS files
├── test/            # Test files
├── App.tsx          # Main app component
└── main.tsx         # Entry point
```

## Technologies Used

- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Routing
- **Vitest** - Testing framework
- **Playwright** - E2E testing

## Contributing

Contributions are welcome! Feel free to submit a pull request.

## License

This project is open source and available under the MIT License.

## Contact

For inquiries, please reach out via the contact form on the portfolio website.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## Deployment

The project can be deployed to various platforms:

### Deploy to Vercel (Recommended)

1. Push your repository to GitHub
2. Go to [Vercel](https://vercel.com) and sign up
3. Click "Add New..." → "Project"
4. Import your GitHub repository
5. Configure project settings (Vite framework detected automatically)
6. Click "Deploy"

### Deploy to Netlify

1. Push your repository to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Set Build command to `npm run build`
6. Set Publish directory to `dist`
7. Click "Deploy site"

### Manual Deployment

```sh
npm run build
# Upload the dist/ folder to your hosting provider
```

The `dist` folder contains the production-ready build of your site.
