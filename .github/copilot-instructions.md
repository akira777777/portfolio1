# AI Coding Agent Instructions for React + Gemini Portfolio

**TL;DR**: Dual-mode React 19 app — Portfolio UI showcase + Gemini-powered Brand Bible Generator.
- **Must-know files**: `src/App.tsx` (routing), `services/geminiService.ts` (AI), `src/styles/ios.css` (mobile)
- **Key pattern**: Static class `GeminiService` (never instantiated), `activeTab: 'portfolio' | 'generator'` binary routing
- **iOS first**: Tailwind safe-area utilities (`safe-*`, `btn-ios`), 100vh alternatives, notch handling
- **Error critical**: Try-catch ALL Gemini calls, log raw responses, validate JSON schemas
- **API key**: Vite injects as `process.env.GEMINI_API_KEY` (create `.env.local` with `GEMINI_API_KEY=sk-...`)

**Quick Tasks**:
- `npm run dev` — Start Vite (localhost:3000, HMR hot reload)
- `npm run build` — Strict TypeScript build, source maps off
- Docker: `./docker.sh start dev` or `docker-compose --profile dev up -d`



## Architecture Overview

### App Root (`src/App.tsx`): Binary Tab Routing
```
User clicks portfolio/generator tab
  ↓
activeTab state: 'portfolio' | 'generator' (binary)
  ├─ Portfolio: Hero → About → Projects → Skills → Contact → Chat
  │  (lazy-loaded sections, Framer Motion scroll animations)
  └─ Generator: Brand Bible form → results display (pending full integration)
  ↓
Scroll handler (100ms throttle via requestAnimationFrame)
  ↓
Progress bar animated (Framer Motion)
```

**State preservation**: `useRef<Record<string, number>>` stores scroll position per tab.

### Gemini Service (`services/geminiService.ts`): Static Class Pattern
**Never instantiate** — call via `GeminiService.methodName()`.

| Method | Input | Output | Model | Special |
|--------|-------|--------|-------|---------|
| `generateBrandBible(mission)` | Text | BrandBible JSON | Gemini 3 Pro | Thinking: 32KB budget, JSON schema |
| `analyzeVision(base64)` | Image | Mission + keywords | Gemini 3 Vision | Extract from mood board |
| `generateBrandImage(...)` | Prompt + config | Base64 image | Gemini 3 Image | Text-to-image |
| `editImage(base64, prompt)` | Image + text | Base64 image | Gemini 2.5 Flash Image | Image-to-image |
| `chat(message, history)` | Text + context | Grounded response | Gemini 3 Flash | Google Search enabled |

**Critical**: Always wrap in try-catch, log `response.text` on errors, validate JSON schemas match response structure.

---

## Essential Patterns

### File Structure
```
src/
  App.tsx                  # Tab router (activeTab binary state, nav bar, footer)
  main.tsx                 # Entry: iOS init, service worker, Suspense boundary
  components/
    Portfolio.tsx          # Legacy container (phasing out)
    sections/              # Lazy-loaded sections (About, Projects, Skills, Contact, Hero)
    three/                 # Three.js Canvas3D wrapper, HeroScene
    ui/                    # Primitives (Button with Framer Motion, Badge, Hero, ErrorBoundary)
  hooks/useScrollProgress.ts    # Scroll listener hook (100ms throttle)
  utils/ios.ts             # Safe area utilities, viewport detection
  styles/
    index.css              # Tailwind config, color palette
    ios.css                # Safe area utilities, dynamic viewport units
    animations.css         # Framer Motion animation definitions
    portfolio.css          # Portfolio-specific styles (legacy)
services/geminiService.ts  # Static class (5 methods, all Gemini flows)

components/                # ⚠️ Legacy/Figma (Navbar, Footer, Carousel)
```

### TypeScript + Naming
- **Strict mode enforced** (`tsconfig.json: "strict": true`)
- **No implicit any** — use generics, interfaces, or explicit types
- **Interface naming**: `XxxProps` for components; domain names for data (`BrandBible`, `ProjectCard`)
- **Enums**: Use for constants (not literal unions)
- **Error handling**: Try-catch + `console.log(raw_response)` for debugging

### Tailwind + iOS
- **Safe areas**: `safe-top`, `safe-bottom`, `safe-left`, `safe-right` (CSS `env()` vars)
- **Viewport units**: `screen-ios` (100vh), `screen-dynamic` (100dvh), `screen-small` (100svh)
- **Touch**: iOS min 44px buttons (`min-h-[44px]`)
- **Dark mode**: `darkMode: 'media'` respects system preference
- **Custom utilities**: `ios-font`, `btn-ios`, `rounded-ios-button` for iOS UI polish
- **Memoization pattern**: Compute class names via `useMemo()` in components

### Component Architecture
**Section Components** (`src/components/sections/`):
- Optional `theme` prop, wrap in `Section` container, mobile-first responsive

**UI Primitives** (`src/components/ui/`):
- **Button**: Memoized, Framer Motion `whileHover`/`whileTap`, variants (primary, secondary, outline)
- **Badge**: Tech stack tags (color pairs)
- **ErrorBoundary**: Wraps Three.js/risky components, graceful fallback

**State Management**:
- `useState` for local state (no Redux/Zustand)
- `useCallback` for memoized handlers (scroll listeners, nav clicks)
- `useMemo` for expensive computations (class names, animations, derived values)
- `useRef` for cross-render state (scroll position tracking, animation refs)

---

## Gemini Integration Deep Dive

### JSON Schema Validation (CRITICAL FOR SUCCESS)
**Every structured response MUST use**:
```typescript
config: {
  responseMimeType: "application/json",
  responseSchema: {
    type: Type.OBJECT,
    properties: {
      name: { type: Type.STRING },
      palette: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: { hex: { type: Type.STRING }, label: { type: Type.STRING } }
        }
      }
    },
    required: ["name", "palette"]  // ⚠️ ALL fields must be listed
  }
}
```
**If schema `required` list doesn't match response fields, Gemini silently returns invalid JSON.**

### Thinking Mode (for Deep Generation)
```typescript
thinkingConfig: { thinkingBudget: 32768 }  // 32KB max thinking tokens
```

### Image Handling
- **Input**: `{ inlineData: { data: base64String, mimeType: 'image/jpeg' } }`
- **Output**: Extract from `response.candidates?.[0]?.content?.parts` → loop for `inlineData`
- **Base64 cleanup**: Remove `data:image/png;base64,` prefix before storing/passing

### Search-Grounded Chat
- Uses `tools: [{ googleSearch: {} }]` for web search
- System instruction: "You are Astra, a master brand strategist. Use Google Search for up-to-date market trends."
- Returns grounding chunks for fact verification

---

## Developer Workflows

### Quick Commands
```bash
npm run dev         # Vite dev server (localhost:3000, HMR hot reload)
npm run build       # Strict TypeScript + minify (source maps off) 
npm run preview     # Test production build locally
npm run lint        # ESLint check with cache
npm run lint:fix    # Auto-fix ESLint issues
npm run type-check  # TypeScript checking without build
npm run build:analyze # Bundle size analysis
npm run optimize    # Full optimization pipeline
node scripts/ios-setup.js # iOS environment setup & testing
```

### Docker Workflows (Production-Ready)
```bash
# Complete Docker Management via ./docker.sh
./docker.sh build [dev|prod|all]   # Build Docker images
./docker.sh start [dev|prod]       # Start containers (dev=HMR, prod=optimized)
./docker.sh stop                   # Stop all containers
./docker.sh restart [dev|prod]     # Restart specific environment
./docker.sh logs [dev|prod]        # View container logs
./docker.sh shell [dev|prod]       # Bash into running container
./docker.sh status                 # Show container status
./docker.sh clean [all]            # Clean up Docker resources

# Docker Compose Profiles
docker-compose --profile dev up -d  # Development: volume mounts, HMR
docker-compose --profile prod up -d # Production: immutable, health checks
docker-compose down                 # Stop all services
```

### Environment Setup
- **`.env.local`**: Create with `GEMINI_API_KEY=sk-...` (use `cp .env.docker .env.local` template)
- **Vite injection**: Loaded via `loadEnv()`, injected as both `process.env.API_KEY` and `process.env.GEMINI_API_KEY`
- **Port**: 3000 (host 0.0.0.0 for Docker/external network access)
- **Hot reload**: Vite watches all `src/` files with 100ms polling
- **iOS Testing**: Run `node scripts/ios-setup.js` for complete iOS environment validation

### Service Worker & PWA
- Registered only in production (`import.meta.env.PROD`)
- Validates MIME type before registration
- Gracefully handles missing `/sw.js` (logs info)
- Entry: `src/main.tsx`

### Docker Architecture (Production-Grade)
**Development Environment**:
- Image: `portfolio-dev:latest` (~900MB with dev tools)
- Base: `node:20-alpine` + git, curl, wget
- Features: Volume mounts, HMR, live editing
- Health checks: curl every 30s
- Command: `npm run dev -- --host`

**Production Environment**:
- Image: `portfolio-prod:latest` (~150MB optimized)
- Multi-stage build: dependencies → builder → serve
- Features: Immutable, health checks, auto-restart
- Command: `serve -s dist -l 3000`
- Network: Isolated bridge (`portfolio-network`)

**CI/CD Integration**:
- GitHub Actions: `.github/workflows/docker-build.yml`
- Automated builds on push/PR to main/develop
- Tests both dev and prod images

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
- **Build Optimization**: Bundle splitting (vendor, 3d-libs, react-dom, framer-motion chunks)
- **Performance**: Memoize callbacks, lazy load sections, throttle scroll handlers (requestAnimationFrame)
- **Accessibility**: Semantic HTML (`<section>`, `<header>`), ARIA labels on interactive elements
- **Mobile-first CSS**: Start with base styles, use `md:`, `lg:` for desktop enhancements
- **Error Boundaries**: Wrap Three.js Canvas3D and other error-prone components
- **ESLint Config**: Supports JS/TS/TSX/JSON/Markdown/CSS with caching enabled
- **iOS Optimization**: Use `scripts/ios-setup.js` for comprehensive iOS testing checklist

---

## Common Pitfalls to Avoid

❌ **Wrong API key variable**: Use both `process.env.API_KEY` and `process.env.GEMINI_API_KEY` (Vite injects both)  
❌ **Mixing old `components/` with new `src/components/`**: Migrate old files or rename  
❌ **Not handling Gemini rate limits (429 errors)**: Add retry logic with exponential backoff  
❌ **Hardcoding viewport values**: Use Tailwind utilities (`safe-*`, `screen-*`) instead  
❌ **Forgetting `responseMimeType: "application/json"`**: Response won't be valid JSON  
❌ **Missing required fields in responseSchema**: Gemini fails if schema doesn't match exactly  
❌ **Not wrapping async Gemini calls in try-catch**: Silent failures in production  
❌ **Docker environment issues**: Always use `./docker.sh` script instead of raw docker commands  
❌ **Bundle size issues**: Run `npm run build:analyze` to identify large chunks  
❌ **iOS testing gaps**: Use `node scripts/ios-setup.js` for comprehensive device/browser validation  

---

## Troubleshooting & Debugging

### Gemini API Issues

#### "process.env.GEMINI_API_KEY is undefined"
**Cause**: Vite `define` config not injecting API key  
**Fix**: 
1. Check `vite.config.ts` has both `process.env.API_KEY` and `process.env.GEMINI_API_KEY`
2. Verify `.env.local` exists with `GEMINI_API_KEY=sk-...` (use `cp .env.docker .env.local`)
3. Restart dev server: `npm run dev`
4. For Docker: Ensure `.env.local` exists before `./docker.sh start`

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

#### Bundle size optimization and analysis
**Commands**: 
- `npm run build:analyze` - Generate bundle size visualization
- `npm run optimize` - Full optimization pipeline
**Key chunks produced**:
- `3d-libs` chunk: Three.js + R3F (~878 KB)
- `react-dom` chunk: React DOM (~134 KB) 
- `framer-motion` chunk: Animation library (~115 KB)
- `src/components/three` chunk: Custom 3D components (~4.2 KB)
- `src/components/sections` chunk: Page sections (~10.7 KB)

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

#### Docker container issues
**Cause**: Environment setup, missing `.env.local`, or Docker daemon issues
**Fix**:
1. Ensure Docker is running: `docker --version`
2. Create environment: `cp .env.docker .env.local` and add GEMINI_API_KEY
3. Use utility script: `./docker.sh build dev && ./docker.sh start dev`
4. Check logs: `./docker.sh logs dev`
5. Shell access for debugging: `./docker.sh shell dev`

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

#### iOS-specific testing and validation
**Tool**: `node scripts/ios-setup.js` - comprehensive iOS environment checker
**Validates**:
- iOS-optimized dependencies (framer-motion, intersection-observer, vite-plugin-pwa)
- PWA configuration (apple-touch-icon, standalone display, portrait orientation)
- CSS utilities (safe areas, viewport units)  
- TypeScript compilation + ESLint + build process
- Generates `IOS_TESTING_CHECKLIST.md` for manual device testing

#### Bundle performance issues
**Cause**: Large chunks loading synchronously, missing lazy loading
**Fix**:
1. Analyze: `npm run build:analyze` to identify large dependencies
2. Check chunk splitting is working (vendor, 3d-libs, react-dom should be separate)
3. Verify lazy loading: `const Component = lazy(() => import('./Component'))`
4. Ensure Suspense boundaries wrap lazy components

---

## References
- **Gemini API Docs**: `@google/genai` structured JSON, thinking mode, vision/image models, grounded search
- **Vite Config**: Environment variable injection via `define`, hot module reload, asset handling
- **Tailwind iOS**: Safe area utilities, dynamic viewport units, notch handling
- **React 19**: Lifecycle hooks, React.FC pattern, strict mode, useCallback optimization
- **Framer Motion**: Animation variants, spring physics, gesture detection
- **Three.js**: Canvas context, materials, geometry, responsive sizing
