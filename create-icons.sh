# PWA Icons Generation Script
# Run this to generate iOS PWA icons

# Create public directory if not exists
mkdir -p public

echo "Creating placeholder PWA icons for iOS optimization..."

# For development, we'll create simple SVG icons that can be converted to PNG later
cat > public/pwa-192x192.png.svg << 'EOF'
<svg width="192" height="192" xmlns="http://www.w3.org/2000/svg">
  <rect width="192" height="192" rx="32" fill="#007AFF"/>
  <text x="96" y="110" font-family="Arial, sans-serif" font-size="40" font-weight="bold" text-anchor="middle" fill="white">📱</text>
  <text x="96" y="140" font-family="Arial, sans-serif" font-size="16" text-anchor="middle" fill="white">Portfolio</text>
</svg>
EOF

cat > public/pwa-512x512.png.svg << 'EOF'
<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" rx="86" fill="#007AFF"/>
  <text x="256" y="280" font-family="Arial, sans-serif" font-size="120" font-weight="bold" text-anchor="middle" fill="white">📱</text>
  <text x="256" y="360" font-family="Arial, sans-serif" font-size="48" text-anchor="middle" fill="white">Portfolio</text>
</svg>
EOF

echo "PWA icon placeholders created. Convert these SVGs to PNG for production."