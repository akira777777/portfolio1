# AI Coding Agent Instructions

## Project Overview
A **React + TypeScript portfolio** featuring an AI-powered Brand Bible Generator. Dual-mode app: portfolio showcase + Gemini-driven brand identity creation (colors, typography, logo prompts).

### Tech Stack
- **Frontend**: React 19, TypeScript 5.8, Vite 6.2
- **Styling**: Tailwind CSS (iOS-optimized safe areas, dynamic units)
- **AI**: Google Gemini API (`@google/genai` v1.38) with structured JSON responses
- **Build**: Vite with React plugin

## Critical Architecture Patterns

### App Structure (Root: `App.tsx`)
- **Theme Management**: Enum-based (`Theme.LIGHT | Theme.DARK`) with system preference detection
- **Tab Navigation**: Binary state (`activeTab: 'portfolio' | 'generator'`) controls major view switching
- **Theme Effect**: DOM class mutation on `<html>` element (dark mode) when theme changes via `useCallback`
- **Layout**: Fixed Header → Main (12-column max-width grid) → Chat + Footer

### Two Application Modes
1. **Portfolio Mode**: Renders Hero → About → Projects
   - Static showcase of developer/designer projects
   - Nested section components in `src/components/sections/`
2. **Generator Mode**: BrandGenerator component
   - Gemini-powered brand architecture generation
   - Takes mission statement → outputs palette, fonts, 6 logo prompts

### Gemini Service Integration (`services/geminiService.ts`)
- **Static class pattern** (no instantiation) - calls via `GeminiService.methodName()`
- **Two main flows**:
  - `generateBrandBible(mission)`: Uses Gemini 3 Pro with **thinking mode** (32KB budget), JSON schema validation
  - `analyzeVision(base64Image)`: Vision analysis of mood boards → mission + keywords
- **API Key**: Injected via Vite `define` (not environment vars) → `process.env.GEMINI_API_KEY`
- **Response Format**: Structured JSON via `responseSchema` type definitions
- **Model**: `gemini-3-pro-preview` (thinking model for deep generation)

## Project-Specific Conventions

### File Organization
```
Root components/          # Deprecated legacy directory (being phased out)
src/
  components/
    Portfolio.tsx         # Main portfolio container
    sections/             # Sectional components (About, Contact, Projects, Skills)
    three/                # Three.js 3D rendering (Canvas3D, HeroScene)
    ui/                   # Reusable UI primitives (Button, Badge, Card, Section)
  hooks/                  # React hooks (useScrollProgress)
  utils/                  # Utilities (ios.ts for safe area handling)
  styles/                 # Global CSS (animations.css, ios.css, portfolio.css, index.css)
```

### TypeScript Patterns
- **Enums for constants**: `Theme`, `ImageSize` (not literal unions)
- **Interface naming**: `XxxProps` for component props, domain-specific for data (`BrandBible`, `Project`)
- **Type exports**: All types in `types.ts` (single source of truth)
- **React.FC pattern**: Explicit `React.FC<Props>` with prop destructuring

### Tailwind + iOS
- **Safe areas**: Spacing utilities `safe-top`, `safe-bottom`, `safe-left`, `safe-right` from `env()`
- **Dynamic viewport units**: `screen-ios` (100vh), `screen-dynamic` (100dvh), `screen-small` (100svh)
- **Touch targets**: iOS minimum 44px for buttons/inputs (`min-h-[44px]`)
- **Dark mode**: `darkMode: 'media'` respects system preference (CSS class fallback for manual toggle)
- **Premium palette**: iOS system colors pre-configured (`ios-blue`, `ios-gray`, etc.)

### Gemini API Patterns
- **JSON Mode**: Always use `responseMimeType: "application/json"` + `responseSchema`
- **Thinking Config**: For complex generation, set `thinkingConfig: { thinkingBudget: 32768 }`
- **Base64 Images**: Vision tasks expect `{ inlineData: { data: base64, mimeType: 'image/jpeg' } }`
- **Error Handling**: Response is `GenerateContentResponse` → extract via `.text()` then `JSON.parse()`

### Gemini Response Schema Examples

#### Brand Bible Schema (generateBrandBible)
```typescript
responseSchema: {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },                    // Primary brand name
    suggestedNames: { type: Type.ARRAY, items: { type: Type.STRING } },
    mission: { type: Type.STRING },                 // Brand purpose statement
    palette: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          hex: { type: Type.STRING },               // e.g. "#3B82F6"
          name: { type: Type.STRING },              // e.g. "Sky Blue"
          usage: { type: Type.STRING }              // e.g. "Primary CTA, headers"
        }
      }
    },
    typography: {
      type: Type.OBJECT,
      properties: {
        header: { type: Type.STRING },              // e.g. "Playfair Display"
        body: { type: Type.STRING },                // e.g. "Inter"
        rationale: { type: Type.STRING }            // Why this pairing works
      }
    },
    primaryLogoPrompt: { type: Type.STRING },       // Main logo generation prompt
    monochromaticLogoPrompt: { type: Type.STRING }, // Single-color variant
    simplifiedIconPrompt: { type: Type.STRING },    // Favicon-ready version
    grayscaleLogoPrompt: { type: Type.STRING },     // Accessibility variant
    secondaryMarkPrompt1: { type: Type.STRING },    // Seal/badge design
    secondaryMarkPrompt2: { type: Type.STRING },    // Symbolic pattern
    usageNotes: { type: Type.STRING }               // Brand guidelines
  },
  required: ["name", "palette", "typography", "primaryLogoPrompt"]
}
```

#### Vision Analysis Schema (analyzeVision)
```typescript
responseSchema: {
  type: Type.OBJECT,
  properties: {
    mission: { type: Type.STRING },        // Extracted brand mission from image
    keywords: { type: Type.ARRAY, items: { type: Type.STRING } }  // 5 aesthetic descriptors
  }
}
```

#### Chat with Web Search Schema (chat)
```typescript
// Uses tools: [{ googleSearch: {} }]
// Returns GenerateContentResponse with text + grounding chunks
// Extract via response.text for direct text, or iterate response.candidates[0].content.parts
```

## Build & Development

### Key Commands
```bash
npm run dev      # Vite dev server (port 3000, host 0.0.0.0)
npm run build    # Production build (TypeScript strict mode enforced)
npm run preview  # Local production preview
```

### Environment Setup
- **Required**: `GEMINI_API_KEY` environment variable (injected by Vite)
- **Entry**: `src/main.tsx` (strict mode, service worker for PWA)
- **Port**: 3000 (configured in `vite.config.ts`)

### Service Worker & PWA
- Conditional registration in production only (`import.meta.env.PROD`)
- Validates MIME type before registering `/sw.js`
- Handles gracefully if missing (logs warning, doesn't crash)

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
  → Suggests brand names
```

### Theme Flow
```
toggleTheme() → setTheme(opposite)
  → useEffect adds/removes 'dark' class on <html>
  → CSS respects .dark selector (Tailwind dark mode)
  → Persisted via localStorage or URL state (configure per feature)
```

## Component Patterns to Follow

### Section Components (`src/components/sections/`)
- Accept `theme` prop if styling differs
- Use `Section` wrapper (custom component for consistent margins/layout)
- Responsive: Base mobile, then `md:` breakpoints

### UI Primitives (`src/components/ui/`)
- **Button**: Accepts `variant`, `size`, `disabled` props
- **Badge**: For tech stacks/tags (background + text color pairs)
- **Card**: Image + title + description + tags + onClick handler
- **Hero**: Full-width section with gradient/animation
- **ProjectCard**: Extends Card with links (live, GitHub)

### State Management
- **Local state** via `useState` (no Redux/Zustand for this scope)
- **Scroll context** via Framer Motion's `useScroll()` + `useTransform()`
- **Theme as prop drilling** (Header receives + passes down to children)

## When to Call Gemini

### Use Cases
1. **Brand generation**: `generateBrandBible(mission)` - for name, palette, typography, logo prompts
2. **Image analysis**: `analyzeVision(base64)` - extract brand mood from uploaded image
3. **Follow-up chat**: Gemini should power chatbot (see `ChatBot` component integration)

### Schema Validation
Always inspect response schema before new features - ensure all required fields map to `BrandBible` TypeScript interface.

## Code Quality Standards
- **Strict TypeScript**: No `any` types; use generics/interfaces for flexibility
- **Accessibility**: Semantic HTML, ARIA labels on interactive elements
- **Performance**: Memoize callbacks (`useCallback`), lazy load heavy components (Three.js scenes)
- **Mobile-first CSS**: Start with base styles, use `md:`, `lg:` for desktop enhancements

## Common Pitfalls
- ❌ Using `darkMode: 'class'` without manual toggle (breaks system preference detection)
- ❌ Forgetting API key injection in Vite config (shows undefined in browser)
- ❌ Mixing old `components/` with new `src/components/` (migrate old files or rename)
- ❌ Not handling Gemini rate limits (429 errors) - add retry logic when scaling
- ❌ Hardcoding viewport/safe area values - use Tailwind utilities instead

## Troubleshooting & Debugging

### Gemini API Issues

#### "process.env.GEMINI_API_KEY is undefined"
**Cause**: Vite `define` config not injecting API key  
**Fix**: Check `vite.config.ts` has:
```typescript
define: {
  'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
}
```
**Debug**: `console.log(process.env.GEMINI_API_KEY)` in browser console - should show truncated key  
**Verify**: `.env.local` exists with `GEMINI_API_KEY=sk-...`

#### "Error: Invalid JSON response from Gemini"
**Cause**: Response schema mismatch or invalid field structure  
**Fix**: 
1. Log raw response: `console.log(response.text)`
2. Verify all `required` fields are in response schema
3. Check Gemini model version matches expected output (v3 Pro vs v2.5)
**Prevention**: Always wrap in try-catch with detailed error logging:
```typescript
try {
  const result = JSON.parse(response.text || '{}') as BrandBible;
  if (!result.palette || result.palette.length === 0) throw new Error('Empty palette');
  return result;
} catch (err) {
  console.error('Gemini parsing failed:', response.text, err);
  throw err;
}
```

#### "429 Too Many Requests"
**Cause**: Hitting Gemini API rate limits  
**Fix**: Add exponential backoff retry:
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

#### "Image generation returns empty"
**Cause**: Image model (`gemini-3-pro-image-preview`) not returning inlineData  
**Fix**: Check response structure:
```typescript
// Loop through candidates → content → parts to find inlineData
for (const part of response.candidates?.[0]?.content?.parts || []) {
  if (part.inlineData?.data) return `data:image/png;base64,${part.inlineData.data}`;
}
// If empty, fallback to placeholder
return await GeminiService.generateAbstractPlaceholder();
```

### Theme & Styling Issues

#### Dark mode not persisting on reload
**Cause**: Theme state stored in React only, not localStorage  
**Fix**: Add persistence to `App.tsx`:
```typescript
useEffect(() => {
  const saved = localStorage.getItem('theme');
  if (saved) setTheme(saved as Theme);
}, []);

useEffect(() => {
  localStorage.setItem('theme', theme);
}, [theme]);
```

#### iOS safe areas not applying
**Cause**: CSS `env()` variables need viewport-fit=cover in meta tag  
**Fix**: Verify `index.html` has:
```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
```
**Test**: In iOS Safari, check DevTools → Layout → scroll area for notch/safe zones

#### Tailwind dark mode affecting components unexpectedly
**Cause**: `darkMode: 'media'` applies globally; individual component dark selectors ignored  
**Fix**: Use `dark:` prefix consistently or switch to `darkMode: 'class'` if manual toggle needed  
**Current approach**: System preference wins - override via `dark:` classnames in components

### Build & Deployment Issues

#### Vite build fails with "Cannot find module"
**Cause**: Import path aliases not resolved or missing files  
**Fix**: Check `vite.config.ts` has resolve alias matching `tsconfig.json`:
```typescript
resolve: {
  alias: {
    '@': path.resolve(__dirname, '.')
  }
}
```
**Verify**: Import uses consistent casing: `import { Card } from '@/src/components/ui/Card'`

#### TypeScript strict mode build errors
**Cause**: `tsconfig.json` has `"strict": true` - no implicit `any`  
**Fix**: 
- Add explicit types: `const x: string = value;`
- Use `as Type` only as last resort with justification
- Check `noImplicitAny`, `strictNullChecks` are intentional

#### Service worker not registering in production
**Cause**: `/sw.js` missing or served with wrong MIME type  
**Fix**: In `src/main.tsx`, app gracefully handles missing SW:
```typescript
// Check MIME type before registering
const contentType = response.headers.get('content-type') || '';
if (!contentType.includes('javascript')) {
  console.info('Skipping service worker: invalid MIME type');
  return;
}
```
**For Vercel/Netlify**: Ensure `public/sw.js` exists and is served as `application/javascript`

### Component & State Issues

#### Header theme toggle not updating child components
**Cause**: Props not passed down or component not re-rendering  
**Fix**: In `App.tsx`, pass theme to Header + all sections:
```typescript
<Header theme={theme} toggleTheme={toggleTheme} ... />
<main>
  <Hero theme={theme} />
  <About theme={theme} />
</main>
```
Verify child components accept `theme: Theme` prop

#### Scroll position resets on tab switch
**Cause**: React remounting components when changing `activeTab`  
**Fix**: Preserve scroll state:
```typescript
const scrollPositions = useRef<Record<string, number>>({});

useEffect(() => {
  return () => {
    scrollPositions.current[activeTab] = window.scrollY;
  };
}, [activeTab]);

useEffect(() => {
  window.scrollTo(0, scrollPositions.current[activeTab] ?? 0);
}, [activeTab]);
```

#### Three.js Canvas3D not rendering
**Cause**: Scene initialization failure or missing WebGL context  
**Fix**: Add error boundary + fallback:
```typescript
<ErrorBoundary fallback={<div>3D scene unavailable</div>}>
  <Canvas3D />
</ErrorBoundary>
```
**Debug**: Check browser console for WebGL errors - may need graphics driver update

### Development Workflow

#### Hot Module Reload (HMR) not working
**Cause**: Vite server config or firewall blocking  
**Fix**: In `vite.config.ts`:
```typescript
server: {
  middlewareMode: false,
  hmr: {
    host: 'localhost',
    port: 3000,
    protocol: 'ws'
  }
}
```
**Alternative**: Run with `npm run dev -- --host` to expose HMR on network

#### Changes not reflecting in browser
**Cause**: Browser cache or stale build  
**Fix**: 
1. Hard refresh: `Ctrl+Shift+R` (Windows) / `Cmd+Shift+R` (Mac)
2. Clear cache: DevTools → Application → Cache Storage
3. Check console for errors preventing hot reload
4. Restart dev server: `npm run dev`

#### Gemini responses different each time
**Cause**: Thinking mode generates varied outputs by design  
**Fix**: If reproducibility needed, reduce `thinkingBudget` or use lower temperature model  
**Current design**: 32KB budget allows creative variation - acceptable for brand generation

---

## References
- **Gemini API Docs**: `@google/genai` structured JSON generation, thinking mode, image models
- **Vite Config**: Environment variable injection via `define`, plugin architecture, HMR config
- **Tailwind iOS**: Safe area utilities, dynamic viewport units (sv\*, dv\*), notch handling
- **React 19**: Lifecycle hooks, React.FC pattern, strict mode implications, useCallback optimization
- **Google Fonts API**: Font pairing compatibility, performance impact of multiple families
