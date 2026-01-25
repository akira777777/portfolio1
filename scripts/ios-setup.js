#!/usr/bin/env node

/**
 * iOS Testing and Optimization Script
 */

import { execSync } from 'child_process';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

console.log('🍎 Starting iOS environment preparation and testing...\n');

// 1. Verify iOS-specific dependencies
console.log('📦 Checking iOS-specific dependencies...');
const packageJson = JSON.parse(readFileSync(join(projectRoot, 'package.json'), 'utf8'));

const iosOptimizedDeps = [
  'framer-motion',
  'intersection-observer', 
  'web-vitals',
  'vite-plugin-pwa',
  'workbox-window'
];

const missingDeps = iosOptimizedDeps.filter(dep => 
  !packageJson.dependencies?.[dep] && !packageJson.devDependencies?.[dep]
);

if (missingDeps.length > 0) {
  console.log(`❌ Missing iOS-optimized dependencies: ${missingDeps.join(', ')}`);
  process.exit(1);
}
console.log('✅ All iOS dependencies are present\n');

// 2. Check PWA configuration
console.log('🔧 Verifying PWA configuration for iOS...');
const viteConfigPath = join(projectRoot, 'vite.config.ts');
if (!existsSync(viteConfigPath)) {
  console.log('❌ vite.config.ts not found');
  process.exit(1);
}

const viteConfig = readFileSync(viteConfigPath, 'utf8');
const pwaChecks = [
  'VitePWA',
  'apple-touch-icon',
  'display: standalone',
  'orientation: portrait-primary'
];

const missingPwaFeatures = pwaChecks.filter(check => !viteConfig.includes(check));
if (missingPwaFeatures.length > 0) {
  console.log(`⚠️  Missing PWA features: ${missingPwaFeatures.join(', ')}`);
} else {
  console.log('✅ PWA configuration is iOS-ready');
}

// 3. Check iOS-specific CSS utilities
console.log('\n🎨 Checking iOS CSS optimizations...');
const iosCssPath = join(projectRoot, 'src/styles/ios.css');
if (!existsSync(iosCssPath)) {
  console.log('❌ iOS-specific CSS file not found');
} else {
  console.log('✅ iOS CSS utilities are available');
}

// 4. Check iOS utility functions
console.log('\n⚡ Checking iOS utility functions...');
const iosUtilsPath = join(projectRoot, 'src/utils/ios.ts');
if (!existsSync(iosUtilsPath)) {
  console.log('❌ iOS utility functions not found');
} else {
  console.log('✅ iOS utility functions are available');
}

// 5. Run TypeScript compilation check
console.log('\n🔍 Running TypeScript compilation check...');
try {
  execSync('npx tsc --noEmit', { cwd: projectRoot, stdio: 'pipe' });
  console.log('✅ TypeScript compilation successful');
} catch (error) {
  console.log('❌ TypeScript compilation errors found');
  console.log(error.stdout?.toString() || error.message);
}

// 6. Run ESLint check
console.log('\n🧹 Running ESLint check...');
try {
  execSync('npx eslint src --ext .ts,.tsx --max-warnings 0', { 
    cwd: projectRoot, 
    stdio: 'pipe' 
  });
  console.log('✅ ESLint check passed');
} catch (error) {
  console.log('⚠️  ESLint warnings/errors found');
  console.log(error.stdout?.toString() || error.message);
}

// 7. Test build process
console.log('\n🏗️  Testing build process...');
try {
  execSync('npm run build', { cwd: projectRoot, stdio: 'pipe' });
  console.log('✅ Build process successful');
  
  // Check build output for iOS optimizations
  const buildOutput = execSync('ls -la dist/', { cwd: projectRoot, stdio: 'pipe' }).toString();
  if (buildOutput.includes('manifest.json') || buildOutput.includes('.webmanifest')) {
    console.log('✅ PWA manifest generated');
  }
  
  if (buildOutput.includes('sw.js') || buildOutput.includes('service-worker.js')) {
    console.log('✅ Service worker generated');
  }
  
} catch (error) {
  console.log('❌ Build process failed');
  console.log(error.stdout?.toString() || error.message);
}

// 8. Generate iOS testing checklist
console.log('\n📋 Generating iOS testing checklist...');
const checklist = `
# iOS Testing Checklist

## 📱 Device Testing
- [ ] iPhone SE (375x667) - Compact screen
- [ ] iPhone 12/13/14 (390x844) - Standard
- [ ] iPhone 12/13/14 Pro Max (428x926) - Large
- [ ] iPad (768x1024) - Tablet
- [ ] iPad Pro (1024x1366) - Large tablet

## 🌐 Browser Testing  
- [ ] Safari iOS (latest)
- [ ] Safari iOS (iOS 13+)
- [ ] Chrome iOS
- [ ] Firefox iOS
- [ ] Edge iOS

## 🎯 Touch & Gesture Testing
- [ ] Touch targets min 44px
- [ ] Scroll momentum (-webkit-overflow-scrolling)
- [ ] Pull-to-refresh disabled where needed
- [ ] Pinch-to-zoom behavior
- [ ] Tap highlight removed
- [ ] Long press gestures

## 🔋 Performance Testing
- [ ] First Contentful Paint < 2s
- [ ] Largest Contentful Paint < 4s
- [ ] Time to Interactive < 5s
- [ ] Memory usage optimization
- [ ] Battery usage testing
- [ ] Network condition testing (3G, 4G, WiFi)

## 🎨 Visual Testing
- [ ] Safe area handling (iPhone X+)
- [ ] Orientation changes (portrait/landscape)
- [ ] Dark mode support
- [ ] Retina display optimization
- [ ] Font smoothing
- [ ] iOS system font usage

## 📦 PWA Testing
- [ ] Add to Home Screen works
- [ ] Standalone mode functions
- [ ] Offline functionality
- [ ] App icon displays correctly
- [ ] Splash screen shows properly
- [ ] Status bar configuration

## 🔧 Functionality Testing
- [ ] Form inputs don't cause zoom
- [ ] Keyboard doesn't shift layout
- [ ] Navigation gestures work
- [ ] Deep linking functions
- [ ] Share API integration
- [ ] Camera/file upload (if applicable)

## 🚀 Production Testing
- [ ] HTTPS deployment
- [ ] CDN optimization
- [ ] Service worker caching
- [ ] Bundle size optimization
- [ ] Code splitting effectiveness
`;

writeFileSync(join(projectRoot, 'IOS_TESTING_CHECKLIST.md'), checklist.trim());
console.log('✅ iOS testing checklist generated');

// 9. Performance recommendations
console.log('\n🚀 Performance Recommendations:');
console.log('• Enable gzip/brotli compression on server');
console.log('• Use WebP images with fallbacks');
console.log('• Implement critical CSS inlining');
console.log('• Use resource hints (preload, prefetch)');
console.log('• Optimize third-party scripts');
console.log('• Consider iOS-specific image formats (HEIC support)');

// 10. Final summary
console.log('\n✨ iOS Environment Setup Complete!');
console.log('\n📝 Next steps:');
console.log('1. Review the generated IOS_TESTING_CHECKLIST.md');
console.log('2. Test on actual iOS devices');
console.log('3. Run: npm run dev to start development');
console.log('4. Run: npm run preview to test production build');
console.log('5. Deploy and test PWA installation');

console.log('\n🔧 Available commands:');
console.log('• npm run dev - Start development server');
console.log('• npm run build - Create production build');  
console.log('• npm run preview - Preview production build');
console.log('• npm run test - Run tests');
console.log('• npm run lint - Run ESLint');
console.log('• npm run analyze - Analyze bundle size');

console.log('\n🍎 Happy iOS development! 🚀');