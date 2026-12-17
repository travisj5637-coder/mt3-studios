import sharp from "sharp";

const TEAL = "#05AD98";
const DEEP_BLUE = "#245F73";
const W = 1200;
const H = 630;

const logo = await sharp("src/assets/studio-logo.png")
  .resize({ height: 240 })
  .toBuffer();

const logoSvg = logo.toString("base64");

const svg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#101820"/>
      <stop offset="1" stop-color="${DEEP_BLUE}"/>
    </linearGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${TEAL}"/>
      <stop offset="1" stop-color="#7FE7D9"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="${W - 120}" cy="90" r="260" fill="${TEAL}" opacity="0.12"/>
  <circle cx="90" cy="${H - 60}" r="200" fill="${DEEP_BLUE}" opacity="0.35"/>
  <image href="data:image/png;base64,${logoSvg}" x="${(W - logo.width * (240 / logo.height)) / 2}" y="90" />
  <text x="50%" y="420" text-anchor="middle" font-family="Outfit, Arial, sans-serif" font-size="64" font-weight="700" fill="#F5F5F0">Imagination is possible</text>
  <rect x="${W / 2 - 110}" y="470" width="220" height="8" rx="4" fill="url(#bar)"/>
  <text x="50%" y="545" text-anchor="middle" font-family="Outfit, Arial, sans-serif" font-size="30" font-weight="500" letter-spacing="8" fill="#9FD8CF">AI ANIMATION · MUSIC · IMAGERY</text>
</svg>`;

const buf = await sharp(Buffer.from(svg))
  .composite([
    {
      input: logo,
      blend: "screen",
    },
  ])
  .png()
  .toFile("public/og-image.png");

console.log(`og-image.png written: ${(buf.size / 1024).toFixed(0)}KB`);