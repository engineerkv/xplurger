# Xplurger

A modern social media application built with React, TypeScript, and Redux Toolkit. Xplurger allows users to share their travel experiences, explore destinations, and manage their bucket lists.

## 🚀 Features

- **Post Feed**: Browse posts with images, videos, and carousels
- **Create Posts**: Upload and edit media with filters, crop, and adjustments
- **Explurge-In**: Tag locations you've visited
- **Traveling To**: Share your travel plans
- **Bucket List**: Manage your travel bucket list
- **Tag People**: Tag friends in your posts
- **Trending Videos**: Discover trending content
- **Comments**: Engage with posts through comments
- **Messages**: Direct messaging with other users
- **Notifications**: Stay updated with activity notifications

## 🛠️ Tech Stack

- **React 19.2.0** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **React Icons** - Icon library

## 📁 Project Structure

```
src/
├── assets/              # Static assets
│   └── svg/            # SVG icon components
├── components/          # React components
│   ├── features/       # Feature-specific components
│   ├── layout/         # Layout components (Header, Sidebar, etc.)
│   └── shared/         # Shared/reusable components
├── constants/          # Constants and static data
│   └── data/          # Dummy data and mock content
├── hooks/              # Custom React hooks
├── pages/              # Page components (routes)
├── services/           # API and service layer
├── store/              # Redux store and slices
├── utils/              # Utility functions
└── App.tsx             # Main app component
```

## 🏗️ Architecture

The project follows a **feature-based modular architecture** with clear separation of concerns:

- **Components**: UI presentation
- **Hooks**: Business logic and state management
- **Services**: API calls and data fetching
- **Store**: Global state management (Redux)
- **Utils**: Pure utility functions
- **Constants**: Static data and configuration

## 🚦 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation & Setup

```bash
# Install dependencies
npm install
```

### Run the development server

```bash
# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Run the unit tests

```bash
# Execute Vitest unit test suite
npm run test
```

### Build for production

```bash
# Build for production
npm run build
```

### Preview

```bash
# Preview production build
npm run preview
```
## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run test` - Run the Vitest unit tests
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## 🎨 Key Features Implementation

### Post Types
- **Regular Posts**: Standard posts with images/videos and carousels
- **Explurged Posts**: Posts with location tags and maps
- **Ad Posts**: Sponsored content

### Media Handling
- Image and video uploads
- Carousel support for multiple media items
- Image editing (crop, rotate, filters, adjustments)
- Lazy loading and caching for performance

### State Management
- Redux Toolkit for global state
- Redux Persist for state persistence
- Custom hooks for feature-specific logic
- Unit-tested reducers and utilities (Vitest)

### Performance Optimizations
- Service Worker for aggressive media caching
- Lazy loading with Intersection Observer
- Image and video optimization
- Code splitting with Vite

## 📦 Dependencies

### Core
- `react` & `react-dom` - React library
- `react-router-dom` - Routing
- `@reduxjs/toolkit` - State management
- `react-redux` - React bindings for Redux
- `redux-persist` - State persistence

### UI
- `react-icons` - Icon library

## 🔧 Development Guidelines

1. **Component Organization**: Keep components small and focused
2. **Custom Hooks**: Extract reusable logic into custom hooks
3. **TypeScript**: Use TypeScript for type safety
4. **Constants**: Extract static data to constants folder
5. **Barrel Exports**: Use index.ts files for clean imports
6. **Code Style**: Follow ESLint and Prettier configurations

## 📄 License

MIT

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
