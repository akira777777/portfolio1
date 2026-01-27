# AI Coding Agent Instructions

## Project Overview
A **React + TypeScript portfolio** featuring an AI-powered Brand Bible Generator. Dual-mode app: portfolio showcase + Gemini-driven brand identity creation (colors, typography, logo prompts).

### Tech Stack
- **Frontend**: React 19, TypeScript 5.8, Vite 6.2
- **Styling**: Tailwind CSS (iOS-optimized safe areas, dynamic units)
- **AI**: Google Gemini API (`@google/genai` v1.38) with structured JSON responses
- **Build**: Vite with React plugin
- **3D**: Three.js with React Three Fiber for interactive scenes
- **Containerization**: Docker + Docker Compose (dev & prod profiles)

---

## Critical Architecture Patterns

### App Structure (Root: `src/App.tsx`)
- **Tab Navigation**: Binary state (`activeTab: 'portfolio' | 'generator'`) controls major view switching
- **Layout**: Fixed Header/Navbar → Main content (max-width grid) → Footer
- **Scroll Progress**: Throttled scroll handler (100ms requestAnimationFrame) updates progress bar
- **iOS Detection**: Lazy iOS optimizations on mount via `initializeIOSOptimizations()` and utilities

### Two Application Modes
1. **Portfolio Mode**: Renders Hero → About → Projects → Skills → Contact → Carousel → Chat
   - Static showcase of developer/designer portfolio
   - Nested section components in `src/components/sections/`
2. **Generator Mode**: Brand Bible Generator (future integration)
   - Gemini-powered brand architecture generation
   - Takes mission statement → outputs palette, fonts, logo prompts

### Gemini Service Integration (`services/geminiService.ts`)
- **Static class pattern** (no instantiation) - calls via `GeminiService.methodName()`
- **Five main flows**:
  - `generateBrandBible(mission)`: Uses Gemini 3 Pro with thinking mode (32KB budget), JSON schema validation
  - `analyzeVision(base64Image)`: Vision analysis of mood boards → mission + keywords
  - `generateBrandImage(prompt, size, style, ratio)`: Image generation with Gemini 3 Pro Image
  - `editImage(base64Image, editPrompt)`: Image editing with Gemini 2.5 Flash Image
  - `chat(message, history)`: Search-grounded conversational AI with tool use
- **API Key**: Injected via Vite `define` in config → `process.env.GEMINI_API_KEY` and `process.env.API_KEY`
- **Response Format**: Structured JSON via `responseSchema` type definitions
- **Models Used**: `gemini-3-pro-preview`, `gemini-3-pro-image-preview`, `gemini-3-flash-preview`, `gemini-2.5-flash-image`

---

## Project-Specific Conventions

### File Organization
```
Root components/          # Deprecated legacy directory (being phased out)
src/
  components/
    Portfolio.tsx         # Main portfolio container
    sections/             # Sectional components (About, Contact, Projects, Skills, NewHeroSection)
    three/                # Three.js 3D rendering (Canvas3D, HeroScene)
    ui/                   # Reusable UI primitives (Button, Badge, Hero, ProjectCard, Section, ErrorBoundary)
  hooks/                  # React hooks (useScrollProgress)
  utils/                  # Utilities (ios.ts for safe area handling, viewport optimization)
  styles/                 # Global CSS (animations.css, ios.css, portfolio.css, new-portfolio.css, index.css)
  main.tsx                # Entry point with service worker registration + iOS init
services/
  geminiService.ts        # Static Gemini API wrapper (all models centralized)
```

### TypeScript Patterns
- **Strict Mode**: `strict: true` in tsconfig enforced - no implicit `any`
- **Enums for constants**: `Theme`, `ImageSize` (not literal unions)
- **Interface naming**: `XxxProps` for component props, domain-specific for data (`BrandBible`)
- **React.FC pattern**: Explicit `React.FC<Props>` with prop destructuring
- **Error handling**: Try-catch with detailed logging, especially for Gemini API calls

### Tailwind + iOS
- **Safe areas**: Spacing utilities `safe-top`, `safe-bottom`, `safe-left`, `safe-right` from `env()`
- **Dynamic viewport units**: `screen-ios` (100vh), `screen-dynamic` (100dvh), `screen-small` (100svh)
- **Touch targets**: iOS minimum 44px for buttons/inputs (`min-h-[44px]`)
- **Dark mode**: `darkMode: 'media'` respects system preference (CSS class fallback for manual toggle)
- **iOS-specific utilities**: `ios-font`, `safe-area-*` classes for notch/safe zone handling

### Component Patterns
- **Section Components** (`src/components/sections/`):
  - Accept optional `theme` prop if styling differs
  - Use `Section` wrapper for consistent margins/layout
  - Responsive: Base mobile, then `md:`, `lg:` breakpoints
  
- **UI Primitives** (`src/components/ui/`):
  - **Button**: Accepts `variant`, `size`, `disabled` props
  - **Badge**: For tech stacks/tags (background + text color pairs)
  - **Hero**: Full-width hero section with gradient/animation
  - **ProjectCard**: Extends Card with links and metadata
  - **Section**: Reusable container with consistent spacing
  - **ErrorBoundary**: Wraps Three.js Canvas3D for graceful fallback

### State Management
- **Local state** via `useState` (no Redux/Zustand - kept simple)
- **useCallback** for memoizing handlers (scroll listeners, nav clicks)
- **useMemo** for expensive computations (current year, derived values)
- **useRef** for tracking state across renders (scroll positions)

---

## Gemini API Integration Details

### JSON Mode & Schema Validation
Always use `responseMimeType: "application/json"` + `responseSchema` for structured output:
```typescript
config: {
  responseMimeType: "application/json",
  responseSchema: {
    type: Type.OBJECT,
    properties: { /* ... */ },
    required: ["field1", "field2"]
  }
}
```

### Thinking Mode Configuration
For deep generation tasks, enable thinking:
```typescript
thinkingConfig: { thinkingBudget: 32768 }  // 32KB max thinking tokens
```

### Image Handling
- **Vision input**: `{ inlineData: { data: base64String, mimeType: 'image/jpeg' } }`
- **Image output**: Extract from `response.candidates?.[0]?.content?.parts` → loop for `inlineData`
- **Base64 handling**: Remove `data:image/png;base64,` prefix when working with raw base64

### Search-Grounded Chat
- Uses `tools: [{ googleSearch: {} }]` for web search capability
- System instruction: `"You are Astra, a master brand strategist. Use Google Search for up-to-date market trends."`
- Returns `GenerateContentResponse` with grounding chunks

---

## Build & Development

### Key Commands
```bash
npm run dev      # Vite dev server (port 3000, host 0.0.0.0 for network access)
npm run build    # Production build (strict TypeScript, source maps disabled)
npm run preview  # Local production preview (same as deployed)
npm run lint     # Check for eslint errors
npm run lint:fix # Auto-fix eslint issues
```

### Docker Commands
```bash
# Using docker.sh utility script
./docker.sh build dev              # Build development image
./docker.sh build prod             # Build production image
./docker.sh start dev              # Start dev container (hot reload)
./docker.sh start prod             # Start prod container (optimized)
./docker.sh logs dev               # View development logs
./docker.sh stop                   # Stop all containers
./docker.sh clean all              # Remove all Docker resources
./docker.sh shell dev              # Open shell in dev container

# Using docker-compose directly
docker-compose --profile dev up -d  # Start development environment
docker-compose --profile prod up -d # Start production environment
docker-compose down                 # Stop all services
```

### Environment Setup
- **Required**: `GEMINI_API_KEY` in `.env.local`
- **Vite injection**: Loaded via `loadEnv()` and injected to `process.env.API_KEY` and `process.env.GEMINI_API_KEY`
- **Port**: 3000 (host 0.0.0.0 for external access)
- **Docker**: Copy `.env.docker` → `.env.local` and fill in API key before running containers

### Service Worker & PWA
- Conditional registration in production only (`import.meta.env.PROD`)
- Validates MIME type before registering `/sw.js`
- Handles gracefully if missing (logs info, doesn't crash)
- Entry point: `src/main.tsx`

### Docker Configuration
- **Dockerfile**: Production build with multi-stage (dependencies → builder → serve)
- **Dockerfile.dev**: Development image with hot reload, volume mounts, git/curl installed
- **docker-compose.yml**: Profiles for dev (with volumes) and prod (optimized, no volumes)
- **.dockerignore**: Excludes node_modules, dist, .git for faster builds
- **docker.sh**: Utility script for build, start, logs, clean, shell operations

**Architecture**:
- **Dev**: Vite dev server with HMR on port 3000, mounted source code for live editing
- **Prod**: Optimized build served via `serve` with health checks, restart policy

---

## Data Flow & Integration Points

### Brand Generation Flow
```
User Input (mission) → GeminiService.generateBrandBible()
  → Gemini 3 Pro (thinking + JSON schema)
  → BrandBible object (typed)
  → UI renders: Palette cards, Font pairings, Logo prompts
```

### Vision Analysis Flow
```
Upload image → toBase64() → analyzeVision(base64)
  → Gemini extracts mission + keywords
  → Suggests brand names + alternative names
```

### Scroll Progress Flow
```
window 'scroll' event (passive listener)
  → requestAnimationFrame (throttle 100ms)
  → Calculate: scrollTop / totalHeight
  → Update progress state
  → Framer Motion scales progress bar
```

### Component Lazy Loading
```
Suspense boundary → lazy import (Hero, ProjectsSection, etc.)
  → Fallback: animated skeleton (gray card with pulse)
  → On interaction/view: component mounts
```

---

## Code Quality Standards
- **Strict TypeScript**: No `any` types; use generics/interfaces for flexibility
- **Accessibility**: Semantic HTML (`<section>`, `<header>`), ARIA labels on interactive elements
- **Performance**: Memoize callbacks, lazy load heavy components, throttle scroll handlers
- **Mobile-first CSS**: Start with base styles, use `md:`, `lg:` for desktop enhancements
- **Error Boundaries**: Wrap Three.js Canvas3D and other error-prone components

---

## Common Pitfalls to Avoid

❌ **Wrong API key variable**: Use `process.env.GEMINI_API_KEY` (matches Vite define config)  
❌ **Mixing old `components/` with new `src/components/`**: Migrate old files or rename  
❌ **Not handling Gemini rate limits (429 errors)**: Add retry logic with exponential backoff  
❌ **Hardcoding viewport values**: Use Tailwind utilities (`safe-*`, `screen-*`) instead  
❌ **Forgetting `responseMimeType: "application/json"`**: Response won't be valid JSON  
❌ **Missing required fields in responseSchema**: Gemini fails if schema doesn't match  
❌ **Not wrapping async Gemini calls in try-catch**: Silent failures in production  

---

## Troubleshooting & Debugging

### Gemini API Issues

#### "process.env.GEMINI_API_KEY is undefined"
**Cause**: Vite `define` config not injecting API key  
**Fix**: 
1. Check `vite.config.ts` has both `process.env.API_KEY` and `process.env.GEMINI_API_KEY`
2. Verify `.env.local` exists with `GEMINI_API_KEY=sk-...`
3. Restart dev server: `npm run dev`

#### "Error: Invalid JSON response from Gemini"
**Cause**: Response schema mismatch or model returning unexpected format  
**Fix**: 
1. Log raw response: `console.log(response.text)`
2. Verify all `required` fields are in responseSchema
3. Check Gemini model version (v3 vs v2.5 have different output formats)

#### "429 Too Many Requests"
**Cause**: Hitting Gemini API rate limits  
**Fix**: Add exponential backoff retry logic:
```typescript
async function withRetry(fn: () => Promise<any>, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (err: any) {
      if (err.status !== 429 || i === maxRetries - 1) throw err;
      await new Promise(r => setTimeout(r, Math.pow(2, i) * 1000));
    }
  }
}
```

#### "Image generation returns empty or placeholder"
**Cause**: Image model (`gemini-3-pro-image-preview`) not returning inlineData  
**Fix**: Check response structure → fallback to placeholder:
```typescript
for (const part of response.candidates?.[0]?.content?.parts || []) {
  if (part.inlineData?.data) return `data:image/png;base64,${part.inlineData.data}`;
}
return await GeminiService.generateAbstractPlaceholder();
```

### Theme & Styling Issues

#### iOS safe areas not applying
**Cause**: CSS `env()` variables need `viewport-fit=cover` in meta tag  
**Fix**: Verify `public/index.html` has:
```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```

#### Scroll progress bar stuck or janky
**Cause**: Scroll handler not throttled or running too frequently  
**Fix**: Ensure `requestAnimationFrame` wrapper is used to limit to ~60fps

### Build & Deployment Issues

#### Vite build fails with "Cannot find module"
**Cause**: Import path aliases not resolved  
**Fix**: Verify `vite.config.ts` and `tsconfig.json` have matching resolve paths:
```typescript
// vite.config.ts
resolve: { alias: { '@': path.resolve(__dirname, '.') } }
// tsconfig.json
"paths": { "@/*": ["./*"] }
```

#### TypeScript strict mode build errors
**Cause**: `tsconfig.json` has `"strict": true` - enforces type safety  
**Fix**: 
- Add explicit types: `const x: string = value;`
- Use `as Type` only as last resort
- Check `noImplicitAny`, `strictNullChecks` are intentional

#### Service worker not registering in production
**Cause**: `/sw.js` missing or served with wrong MIME type  
**Fix**: App gracefully handles missing SW in `src/main.tsx` - check browser console for warnings

### Component & Performance Issues

#### Lazy-loaded component never renders
**Cause**: Suspense fallback showing indefinitely or error silently  
**Fix**: 
- Add `ErrorBoundary` wrapper to catch loading errors
- Check browser console for import/module resolution errors
- Verify component export is default: `export default Hero`

#### Three.js Canvas3D not rendering
**Cause**: Scene initialization failure or missing WebGL context  
**Fix**: 
- Add `ErrorBoundary` with fallback UI
- Check browser console for WebGL errors (may need graphics driver update)
- Verify Three.js and React Three Fiber versions are compatible

#### Scroll position resets on tab switch
**Cause**: React remounting components when changing `activeTab`  
**Fix**: Preserve scroll state:
```typescript
const scrollPositions = useRef<Record<string, number>>({});

useEffect(() => {
  return () => { scrollPositions.current[activeTab] = window.scrollY; };
}, [activeTab]);

useEffect(() => {
  window.scrollTo(0, scrollPositions.current[activeTab] ?? 0);
}, [activeTab]);
```

#### Framer Motion animations cause jank
**Cause**: Layout animations without GPU acceleration  
**Fix**: Use `transform` and `opacity` for animations, avoid layout properties

---

## References
- **Gemini API Docs**: `@google/genai` structured JSON, thinking mode, vision/image models, grounded search
- **Vite Config**: Environment variable injection via `define`, hot module reload, asset handling
- **Tailwind iOS**: Safe area utilities, dynamic viewport units, notch handling
- **React 19**: Lifecycle hooks, React.FC pattern, strict mode, useCallback optimization
- **Framer Motion**: Animation variants, spring physics, gesture detection
- **Three.js**: Canvas context, materials, geometry, responsive sizing
