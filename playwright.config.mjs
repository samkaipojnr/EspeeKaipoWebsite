import { defineConfig } from '@playwright/test';

// Set PORT to run the tests against a different local port (default 8765).
const PORT = Number(process.env.PORT || 8765);

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    channel: 'chrome',
    timezoneId: 'Pacific/Auckland',
  },
  webServer: {
    command: `python3 -m http.server ${PORT} --bind 127.0.0.1`,
    port: PORT,
    reuseExistingServer: true,
  },
});
