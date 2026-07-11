# CLAUDE.md

## Project Overview

FlyRank Frontend AI Engineering Internship - A modern web application demonstrating frontend development skills with AI-assisted development practices.

## Tech Stack

### Core Framework
- **Next.js** (v14+) - React framework with App Router
- **React** (v18+) - UI component library
- **TypeScript** (v5+) - Type-safe JavaScript

### Styling & UI
- **Tailwind CSS** (v3+) - Utility-first CSS framework
- **CSS Modules** - Component-scoped styling

### Runtime
- **Node.js** (v18+) - JavaScript runtime environment

## Coding Standards

### Component Design
- Use functional components with hooks
- Create reusable, single-responsibility components
- Keep components small and focused (< 200 lines)
- Use proper prop typing with TypeScript interfaces

### Code Quality
- Write self-documenting code with clear variable names
- Add JSDoc comments for complex functions
- Use TypeScript strict mode
- Follow ESLint and Prettier configurations
- Maintain consistent formatting

### Git Workflow
- Follow Conventional Commits specification
- Write descriptive commit messages
- Keep commits atomic and focused
- Always include Co-Authored-By line when using AI assistance

### Best Practices
- Avoid prop drilling - use Context API when needed
- Implement error boundaries for robust error handling
- Use React.memo() for performance optimization where appropriate
- Keep business logic separate from UI components
- Write accessible HTML (ARIA labels, semantic elements)

## AI Development Assistant

**Claude Code** is integrated into the development workflow to:
- Generate boilerplate code
- Refactor and optimize existing code
- Write documentation
- Debug issues
- Suggest best practices

All AI-assisted commits include proper attribution.

## Project Structure

```
flyrank-frontend-ai/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable React components
│   ├── ui/               # UI primitives (buttons, inputs)
│   └── shared/           # Shared components
├── public/               # Static assets
│   ├── images/          # Image files
│   └── icons/           # Icon files
├── styles/              # Additional stylesheets
├── lib/                 # Utility functions (to be added)
├── types/               # TypeScript type definitions (to be added)
└── hooks/               # Custom React hooks (to be added)
```

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript compiler check
```

## Environment Setup

1. Node.js v18 or higher
2. Git configured with your credentials
3. VS Code (recommended) with extensions:
   - ESLint
   - Prettier
   - Tailwind CSS IntelliSense
   - TypeScript and JavaScript Language Features