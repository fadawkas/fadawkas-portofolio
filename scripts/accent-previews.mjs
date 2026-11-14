import process from 'node:process';
import console from 'node:console';
import { createServer } from 'vite';

const accents = [
  ['Previous lime', '#D8E778'],
  ['Purple', '#60289B'],
  ['Green', '#8BD450'],
];

const luminance = (rgb) => rgb.map((channel) => {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}).reduce((total, value, index) => total + value * [0.2126, 0.7152, 0.0722][index], 0);

const servers = [];
const close = async () => {
  await Promise.all(servers.map((server) => server.close()));
};

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, async () => {
    await close();
    process.exit(0);
  });
}

try {
  for (const [index, [name, hex]] of accents.entries()) {
    const rgb = hex.slice(1).match(/../g).map((channel) => parseInt(channel, 16));
    const background = luminance(rgb);
    const inkContrast = (background + 0.05) / (luminance([18, 17, 15]) + 0.05);
    const ivoryContrast = (luminance([244, 239, 230]) + 0.05) / (background + 0.05);
    const foreground = inkContrast >= ivoryContrast ? '#12110F' : '#F4EFE6';
    // Move hover toward the opposite extreme to retain foreground contrast.
    const hover = rgb.map((channel) => Math.round(
      foreground === '#12110F' ? channel + (255 - channel) * 0.12 : channel * 0.88,
    ));
    const port = 5173 + index;
    const server = await createServer({
      server: { host: '127.0.0.1', port, strictPort: true },
      plugins: [{
        name: 'accent-preview',
        transformIndexHtml() {
          return [{
            tag: 'style',
            children: `:root {
              --accent: ${rgb.join(' ')};
              --accent-hover: ${hover.join(' ')};
              --accent-focus: ${rgb.join(' ')};
            }
            .bg-accent.text-notion-black { color: ${foreground}; }
            html.dark :focus-visible { outline-color: #F4EFE6; }
            html:not(.dark) :focus-visible { outline-color: #12110F; }`,
            injectTo: 'head',
          }];
        },
      }],
    });
    servers.push(server);
    await server.listen();
    console.log(`${name.padEnd(13)} ${hex}  http://localhost:${port}`);
  }
} catch (error) {
  console.error(error);
  await close();
  process.exitCode = 1;
}
