# AGENTS.md - Development Guidelines for Certificate Generator

This document provides comprehensive guidelines for development in this React TypeScript certificate generator application.

## Build, Lint, and Test Commands

### Development Server
```bash
npm run dev
```
Starts the Vite development server with hot reloading.

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist` directory.

### Linting
```bash
npm run lint
```
Runs ESLint to check code quality and style across all TypeScript/TSX files.

### Type Checking
```bash
npm run typecheck
```
Runs TypeScript compiler in no-emit mode to check for type errors using `tsconfig.app.json`.

### Preview Production Build
```bash
npm run preview
```
Serves the production build locally for testing.

### Testing
**Note**: No test framework is currently configured. When adding tests:
- Use Vitest (recommended for Vite projects)
- Run single tests with: `npm run test -- --run path/to/test.spec.ts`
- Run all tests: `npm run test`

## Code Style Guidelines

### TypeScript Configuration
- **Strict mode enabled**: All TypeScript strict checks are active
- **Unused variables/parameters**: Compiler will error on unused locals/parameters
- **Target**: ES2020 with modern module resolution
- **JSX**: Uses React JSX transform (`react-jsx`)

### Import Organization
Group imports logically with empty lines between groups:
```typescript
// React imports
import { useState, useEffect } from 'react';

// Third-party libraries
import { ChevronLeft } from 'lucide-react';

// Local imports - types first
import { CertificateState } from '../types/certificate';

// Local imports - components/utilities
import { Sidebar } from './Sidebar';
import { formatDate } from '../utils/dateUtils';
```

### Component Patterns

#### Functional Components
```typescript
interface ComponentProps {
  title: string;
  onClick?: () => void;
}

export function MyComponent({ title, onClick }: ComponentProps) {
  return (
    <button onClick={onClick}>
      {title}
    </button>
  );
}
```

#### Default Exports
Use default exports only for the main App component:
```typescript
function App() {
  // component logic
}

export default App;
```

### State Management

#### Context API Pattern
```typescript
interface ContextType {
  state: AppState;
  updateState: (updates: Partial<AppState>) => void;
}

const MyContext = createContext<ContextType | undefined>(undefined);

export function MyProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  const updateState = (updates: Partial<AppState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  return (
    <MyContext.Provider value={{ state, updateState }}>
      {children}
    </MyContext.Provider>
  );
}

export function useMyContext() {
  const context = useContext(MyContext);
  if (!context) {
    throw new Error('useMyContext must be used within MyProvider');
  }
  return context;
}
```

#### State Updates
Always use functional updates for state changes:
```typescript
// ✅ Good
setState(prev => ({ ...prev, count: prev.count + 1 }));

// ❌ Avoid
setState({ ...state, count: state.count + 1 });
```

### Type Definitions

#### Interface Naming
Use PascalCase for interfaces and descriptive names:
```typescript
export interface CertificateDesign {
  templateId: string;
  color: string;
  font: string;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  language: string;
}
```

#### Union Types
Use union types for constrained values:
```typescript
export type ExportFormat = 'pdf' | 'png' | 'jpg';
export type DateFormat = 'short' | 'long' | 'numeric';
```

#### Optional Properties
Use `?` for optional properties:
```typescript
interface Signature {
  image?: string;  // Optional
  name: string;    // Required
  title: string;   // Required
}
```

### Styling with Tailwind CSS

#### Custom Color Palette
Use the predefined color tokens:
```typescript
// ✅ Use design tokens
className="bg-musa-primary text-white hover:bg-musa-accent"

// ❌ Avoid hardcoded colors
className="bg-[#4B00B4] text-white hover:bg-[#7C3AED]"
```

Available colors:
- `musa-primary`: '#4B00B4' (main purple)
- `musa-accent`: '#7C3AED' (lighter purple)
- `musa-bg`: '#F8F9FA' (background)
- `musa-border`: '#E5E7EB' (borders)
- `musa-text`: '#111827' (text)

#### Font Families
```typescript
className="font-inter"     // Inter (default)
className="font-montserrat" // Montserrat
```

### Error Handling

#### Async Functions
Use try/catch with descriptive error messages:
```typescript
export async function exportCertificate(format: ExportFormat): Promise<void> {
  try {
    const canvas = document.getElementById('certificate-canvas');
    if (!canvas) {
      throw new Error('Certificate canvas not found');
    }

    const htmlCanvas = await html2canvas(canvas, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
    });

    // Process canvas...
  } catch (error) {
    console.error('Failed to export certificate:', error);
    throw error;
  }
}
```

#### Context Validation
Always validate context usage:
```typescript
export function useCertificate() {
  const context = useContext(CertificateContext);
  if (!context) {
    throw new Error('useCertificate must be used within CertificateProvider');
  }
  return context;
}
```

### Naming Conventions

#### Components
- PascalCase for component names
- Descriptive and specific names
```typescript
// ✅ Good
export function CertificateCanvas() {}
export function DesignStep() {}
export function ColorPicker() {}

// ❌ Avoid
export function Canvas() {}
export function Step1() {}
export function Picker() {}
```

#### Hooks and Functions
- camelCase for custom hooks and utility functions
```typescript
export function useCertificate() {}
export function formatDate() {}
export function exportCertificate() {}
```

#### Files
- PascalCase for components: `CertificateCanvas.tsx`
- camelCase for utilities: `exportUtils.ts`
- kebab-case for config: `tailwind.config.js`

### File Structure
```
src/
├── components/          # UI components
│   ├── steps/          # Step-specific components
│   └── ...
├── context/            # React contexts
├── types/              # TypeScript definitions
├── utils/              # Utility functions
└── ...
```

### Performance Considerations

#### Component Optimization
```typescript
// Use React.memo for expensive components
export const CertificateCanvas = React.memo(function CertificateCanvas() {
  // component logic
});
```

#### Image Optimization
```typescript
// Use appropriate image formats and lazy loading
<img
  src={certificateImage}
  alt="Certificate"
  loading="lazy"
  className="w-full h-auto"
/>
```

### Accessibility
```typescript
// Always include alt text and proper ARIA labels
<button
  onClick={handleClick}
  aria-label="Next step"
  className="..."
>
  <ChevronRight aria-hidden="true" />
</button>
```

### Git Commit Messages
Follow conventional commit format:
```
feat: add PDF export functionality
fix: resolve canvas rendering issue
refactor: simplify state management logic
docs: update component documentation
```

### Environment Variables
- Use `.env` files for environment-specific configuration
- Prefix with `VITE_` for client-side variables
- Never commit secrets or sensitive data

### Third-party Libraries
Currently used:
- **React 18** with hooks
- **TypeScript 5.5** with strict mode
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **html2canvas** for canvas export
- **jsPDF** for PDF generation
- **Supabase** for backend services

When adding new libraries:
1. Check if functionality already exists
2. Prefer smaller, well-maintained packages
3. Update dependencies regularly
4. Add proper TypeScript types