# Portfolio with AI-Powered Brand Bible Generator

A **React + TypeScript portfolio** featuring an AI-powered Brand Bible Generator powered by Google Gemini API. Fully containerized with Docker for development and production.

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose installed
- Gemini API Key ([get one free](https://aistudio.google.com/app/apikey))

### 5-Minute Setup

```bash
# 1. Clone and navigate
git clone <repo> portfolio
cd portfolio

# 2. Setup environment
cp .env.docker .env.local
# Edit .env.local - add your GEMINI_API_KEY

# 3. Start development
./docker.sh start dev

# 4. Open browser
# http://localhost:3000
```

See [DOCKER-QUICK-START.md](./DOCKER-QUICK-START.md) for more options.

## 📦 What's Inside

### Tech Stack
- **Frontend**: React 19, TypeScript 5.8, Vite 6.2
- **Styling**: Tailwind CSS + iOS-optimized utilities
- **AI**: Google Gemini API (`@google/genai`)
- **3D**: Three.js + React Three Fiber
- **Containerization**: Docker + Docker Compose

### Features
- ✅ Portfolio showcase (Hero, Projects, Skills, About, Contact)
- ✅ AI-powered Brand Bible Generator (Gemini integration)
- ✅ Vision analysis (upload mood board → extract brand mission)
- ✅ Image generation & editing (Gemini image models)
- ✅ Search-grounded chat (with web search capability)
- ✅ iOS-optimized (safe areas, dynamic viewport units)
- ✅ Dark mode support
- ✅ Fully containerized (dev & prod profiles)

## 📂 Project Structure

```
.
├── src/
│   ├── App.tsx                    # Root component
│   ├── main.tsx                   # Entry point
│   ├── components/
│   │   ├── sections/              # Page sections
│   │   ├── three/                 # Three.js components
│   │   └── ui/                    # Reusable UI primitives
│   ├── services/
│   │   └── geminiService.ts       # Gemini API wrapper
│   ├── hooks/                     # React hooks
│   ├── utils/                     # Utilities (iOS handling)
│   └── styles/                    # Global CSS
├── Dockerfile                     # Production build
├── Dockerfile.dev                 # Development with HMR
├── docker-compose.yml             # Service orchestration
├── docker.sh                       # Utility script
├── .env.docker                    # Environment template
├── DOCKER.md                      # Full Docker guide
└── DOCKER-QUICK-START.md          # Quick reference

```

## 🐳 Docker Commands

### Development (with hot reload)
```bash
./docker.sh start dev         # Start dev environment
./docker.sh logs dev          # View logs
./docker.sh stop              # Stop containers
```

### Production (optimized)
```bash
./docker.sh build prod        # Build optimized image
./docker.sh start prod        # Run production server
./docker.sh logs prod         # View logs
```

### Utility Commands
```bash
./docker.sh build [dev|prod]  # Build images
./docker.sh restart [dev|prod]# Restart containers
./docker.sh shell [dev|prod]  # Open shell in container
./docker.sh clean all         # Remove all resources
./docker.sh help              # Show all commands
```

For more details, see [DOCKER.md](./DOCKER.md).

## 🛠️ Development

### Without Docker
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
npm run lint:fix
```

### Environment Variables

Create `.env.local`:
```env
GEMINI_API_KEY=your_api_key_here
```

For Docker, copy from `.env.docker`:
```bash
cp .env.docker .env.local
```

## 🔌 Gemini API Integration

### Available Methods

1. **Generate Brand Bible**
   ```typescript
   const brandBible = await GeminiService.generateBrandBible(mission);
   // Returns: { name, palette, typography, logoPrompts, ... }
   ```

2. **Analyze Vision**
   ```typescript
   const analysis = await GeminiService.analyzeVision(base64Image);
   // Returns: { mission, keywords }
   ```

3. **Generate Brand Image**
   ```typescript
   const imageUrl = await GeminiService.generateBrandImage(
     prompt, ImageSize, style, aspectRatio
   );
   ```

4. **Edit Image**
   ```typescript
   const editedImage = await GeminiService.editImage(base64Image, editPrompt);
   ```

5. **Search-Grounded Chat**
   ```typescript
   const response = await GeminiService.chat(message, history);
   ```

See `services/geminiService.ts` for implementation.

## 📝 Architecture

### Two Application Modes

1. **Portfolio Mode**: Static showcase
   - Hero section with glitch effects
   - Projects grid
   - Skills & technologies
   - Contact form
   - Chat interface

2. **Generator Mode**: AI-powered brand creation
   - Mission statement input
   - Palette generation
   - Typography selection
   - Logo prompt generation
   - Vision analysis (upload mood board)

### Data Flow

```
User Input → GeminiService → Structured JSON Response
          ↓
     React Components
          ↓
     Tailwind Styling
          ↓
     Browser Display
```

## 🎯 Key Features

### iOS Optimization
- Safe area handling (`safe-top`, `safe-bottom`, etc.)
- Dynamic viewport units (`100dvh`, `100svh`)
- Touch-friendly buttons (min 44px)
- Notch & safe zone awareness

### Performance
- Lazy loading for heavy components
- Throttled scroll handlers (100ms)
- Framer Motion animations (GPU-accelerated)
- Optimized Docker production image (~150MB)

### TypeScript Strict Mode
- `strict: true` enforced
- No implicit `any` types
- Full type safety

## 🧪 Testing

```bash
# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Build verification
npm run build
```

## 🚢 Deployment

### Docker Compose
```bash
# On server
git clone <repo>
cd portfolio
cp .env.docker .env.local
# Edit .env.local with API key

./docker.sh build prod
./docker.sh start prod
```

### Vercel (without Docker)
```bash
# Connected via .vercel/project.json
vercel deploy --prod
```

### Custom Server
```bash
# Build static files
npm run build

# Serve dist/ folder with any static server
# Or use the production Docker container
```

## 📚 Documentation

- **[DOCKER.md](./DOCKER.md)** - Complete Docker setup guide
- **[DOCKER-QUICK-START.md](./DOCKER-QUICK-START.md)** - Quick reference
- **[.github/copilot-instructions.md](.github/copilot-instructions.md)** - AI agent guidelines
- **[vite.config.ts](./vite.config.ts)** - Build configuration
- **[tsconfig.json](./tsconfig.json)** - TypeScript configuration

## 🐛 Troubleshooting

### Container won't start
```bash
# Check environment
cat .env.local | grep GEMINI_API_KEY

# View logs
./docker.sh logs dev

# Rebuild
./docker.sh clean all
./docker.sh build dev
```

### Port 3000 in use
```bash
# Option 1: Kill process
lsof -ti:3000 | xargs kill -9

# Option 2: Use different port in docker-compose.yml
# Change: ports: ["3000:3000"] → ["3001:3000"]
```

### Hot reload not working
```bash
# Restart dev container
./docker.sh restart dev

# Check Vite logs
./docker.sh logs dev | grep -i vite
```

See [DOCKER.md](./DOCKER.md#troubleshooting) for more solutions.

## 📄 License

MIT License - feel free to use for personal or commercial projects.

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m "Add your feature"`
3. Push to branch: `git push origin feature/your-feature`
4. Open a Pull Request

## 📧 Contact

- GitHub: [@akira777777](https://github.com/akira777777)
- Email: Your contact here

---

Made with ❤️ using React, TypeScript, Gemini AI, and Docker.
