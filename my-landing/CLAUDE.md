# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**MyLanding** is a full-stack portfolio website with:
- **Frontend**: Angular 16 SPA with component-based layout (portfolio sections, projects, experiences, skills, courses, contact, chatbot)
- **Backend**: Node.js/Express server with OpenAI API integration for an interactive chatbot feature
- Both frontend and backend are in the same monorepo but run independently

## Development Environment Setup

The project requires:
- Node.js with npm
- `.env` file with `OPENAI_API_KEY` for the chatbot backend
- Two separate dev servers: Angular frontend (port 4200) and Express backend (port 3000)

## Common Commands

### Frontend (Angular)
- `npm start` — Start Angular dev server (http://localhost:4200)
- `npm run build` — Build production bundle to `dist/my-landing/`
- `npm run watch` — Build in watch mode during development
- `npm test` — Run unit tests via Karma

### Backend (Express)
- `npm run backend` — Start Express server (port 3000)
- `npm run backend:dev` — Start with nodemon for auto-reload during development

### Running Full Stack
For local development, you need two terminal windows:
1. Terminal 1: `npm start` (Angular frontend)
2. Terminal 2: `npm run backend:dev` (Node.js backend)

## Architecture

### Frontend Structure (`src/app/`)
- **Components**: Each major section has its own component (aboutme, projects, experiences, habilidades, cursos, contact, chatbot, exchange, tech, etc.)
- **Routing**: Defined in `app-routing.module.ts`
- **Assets**: Images, videos, and PDF (CV) stored in `src/assets/`
- **Styling**: Global styles in `src/styles.css`, component-level CSS files alongside templates

### Backend (`app.js`)
- Express server with CORS enabled
- `/api/chat` endpoint: Handles chatbot requests using OpenAI Assistants API
- **User Thread Management**: Maintains separate conversation threads per user in `userThreads` object
- OpenAI client initialized with `OPENAI_API_KEY` from `.env`

### Key Integration Point
The chatbot component (frontend) communicates with the backend via POST requests to `/api/chat`, sending user messages and receiving AI responses. Each user gets a persistent thread ID for maintaining conversation history.

## TypeScript & Compilation
- Strict mode enabled (`"strict": true`)
- Target: ES2022
- Components use decorators and dependency injection
- Module resolution: Node
- Tests use Jasmine/Karma (`.spec.ts` files)

## Git Context
Recent work includes adding new UPM courses, tech stack updates, tool reorganization, web projects, and exchange component integration.
