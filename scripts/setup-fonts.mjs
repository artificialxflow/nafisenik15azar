import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';

const FONTS_DIR = path.join(process.cwd(), 'public', 'fonts');

const FONT_FILES = [
  {
    filename: 'Shabnam-Regular.woff2',
    url: 'https://raw.githubusercontent.com/rastikerdar/shabnam-font/master/dist/Shabnam.woff2',
  },
  {
    filename: 'Shabnam-Medium.woff2',
    url: 'https://raw.githubusercontent.com/rastikerdar/shabnam-font/master/dist/Shabnam-Medium.woff2',
  },
  {
    filename: 'Shabnam-Bold.woff2',
    url: 'https://raw.githubusercontent.com/rastikerdar/shabnam-font/master/dist/Shabnam-Bold.woff2',
  },
];

function downloadFile(url, dest, redirects = 0) {
  return new Promise((resolve, reject) => {
    if (redirects > 5) {
      reject(new Error('Too many redirects'));
      return;
    }

    const request = https.get(url, { timeout: 10000 }, (response) => {
      if (
        response.statusCode &&
        response.statusCode >= 300 &&
        response.statusCode < 400 &&
        response.headers.location
      ) {
        response.resume();
        downloadFile(response.headers.location, dest, redirects + 1)
          .then(resolve)
          .catch(reject);
        return;
      }

      if (response.statusCode !== 200) {
        response.resume();
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
        return;
      }

      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => {
        try {
          const buffer = Buffer.concat(chunks);
          if (buffer.length < 1024) {
            reject(new Error(`Downloaded file too small (${buffer.length} bytes)`));
            return;
          }
          fs.writeFileSync(dest, buffer);
          resolve();
        } catch (err) {
          reject(err);
        }
      });
    });

    request.on('timeout', () => {
      request.destroy();
      reject(new Error(`Timeout downloading ${url}`));
    });

    request.on('error', (err) => {
      reject(err);
    });
  });
}

async function setupFonts() {
  try {
    fs.mkdirSync(FONTS_DIR, { recursive: true });
  } catch (err) {
    console.warn('[setup-fonts] Unable to ensure public/fonts directory:', err.message);
    return;
  }

  for (const font of FONT_FILES) {
    const targetPath = path.join(FONTS_DIR, font.filename);
    if (fs.existsSync(targetPath) && fs.statSync(targetPath).size > 1024) {
      continue;
    }

    try {
      await downloadFile(font.url, targetPath);
      console.log(`[setup-fonts] Provisioned ${font.filename}`);
    } catch (err) {
      console.warn(
        `[setup-fonts] Offline or skipped ${font.filename} (${err.message}). Continuing build gracefully.`
      );
    }
  }
}

setupFonts().catch((err) => {
  console.warn('[setup-fonts] Non-fatal font setup warning:', err.message);
});
