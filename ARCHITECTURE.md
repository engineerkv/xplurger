# Xplurger Architecture

## Project Structure

This project follows a **feature-based modular architecture** with clear separation of concerns.

```
src/
├── app/                    # App-level configuration
│   ├── App.tsx
│   └── App.css
│
├── components/             # Shared/reusable components
│   ├── common/             # Common UI components (Button, Input, Modal, etc.)
│   └── layout/             # Layout components
│       ├── Header/
│       ├── Sidebar/
│       └── BottomNavigation/
│
├── features/               # Feature-based modules
│   ├── posts/              # Posts feature
│   │   ├── components/     # Post-specific components
│   │   │   ├── PostItem/
│   │   │   └── PostList/
│   │   ├── hooks/          # Post-specific hooks
│   │   │   └── usePostActions.ts
│   │   ├── services/       # API/services layer
│   │   │   └── postService.ts
│   │   ├── store/          # Redux slice
│   │   │   └── postSlice.ts
│   │   ├── types/          # Type definitions
│   │   │   └── post.ts
│   │   └── utils/          # Post-specific utilities
│   │
│   ├── create/             # Create post feature
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── profile/            # Profile feature
│   └── messages/           # Messages feature
│
├── pages/                  # Page components (route-level)
│   ├── HomePage.tsx
│   ├── CreatePage.tsx
│   ├── TrendingPage.tsx
│   └── ...
│
├── hooks/                  # Shared custom hooks
│   └── index.ts            # Re-exports store hooks
│
├── services/               # Shared services (API, etc.)
│
├── store/                  # Redux store configuration
│   ├── store.ts
│   └── hooks.ts
│
├── types/                  # Shared types (legacy - being migrated)
│
├── utils/                  # Utility functions
│   └── index.ts
│
├── constants/              # Constants and configuration
│   └── index.ts
│
└── assets/                 # Static assets
```

## Architecture Principles

### 1. Feature-Based Organization
- Each feature is self-contained with its own components, hooks, services, types, and utils
- Features can be easily added, removed, or modified independently
- Clear boundaries between features

### 2. Separation of Concerns
- **Components**: UI presentation only
- **Hooks**: Business logic and state management
- **Services**: API calls and data fetching
- **Store**: Global state management (Redux)
- **Utils**: Pure utility functions
- **Types**: Type definitions

### 3. Barrel Exports
- Each module has an `index.ts` file for clean imports
- Example: `import { PostItem, PostList } from '../features/posts/components'`

### 4. Component Organization
- **Layout Components**: Header, Sidebar, Navigation (shared across app)
- **Feature Components**: PostItem, PostList (feature-specific)
- **Common Components**: Reusable UI primitives (to be added)

### 5. Custom Hooks
- Extract reusable logic into custom hooks
- Example: `usePostActions` for post interactions

### 6. Service Layer
- All API calls go through service layer
- Easy to mock for testing
- Centralized error handling (to be implemented)

## Import Guidelines

### Preferred Import Style
```typescript
// ✅ Good - Feature-based imports
import { PostItem, PostList } from '../features/posts/components'
import { usePostActions } from '../features/posts/hooks'
import { convertFilesToMedia } from '../features/create/utils'

// ✅ Good - Layout components
import { Header, Sidebar } from '../components/layout'

// ✅ Good - Shared utilities
import { formatNumber, shareContent } from '../utils'
import { NAV_TABS } from '../constants'

// ❌ Bad - Deep imports
import PostItem from '../features/posts/components/PostItem/PostItem'
```

## Best Practices

1. **Keep components small and focused**
2. **Use custom hooks for complex logic**
3. **Extract constants to constants folder**
4. **Use TypeScript for type safety**
5. **Memoize expensive components with React.memo**
6. **Use useCallback for event handlers passed as props**
7. **Keep services pure (no side effects in utils)**
8. **Use barrel exports for clean imports**

## Future Improvements

- [ ] Add common UI components (Button, Input, Modal)
- [ ] Implement proper API service layer
- [ ] Add error boundaries
- [ ] Add loading states management
- [ ] Implement proper error handling
- [ ] Add unit tests for utilities and hooks
- [ ] Add integration tests for features

