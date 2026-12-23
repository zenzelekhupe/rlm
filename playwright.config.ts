import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
// Run `npm run build` first. The tests use the production build and the local Supabase stack.
export default defineConfig({
  testDir: "tests/e2e",
  outputDir: "test-results",
  timeout: 45_000,
  workers: 3,
  reporter: [["list"]],
  use: { baseURL: `http://localhost:${PORT}`, screenshot: "only-on-failure", locale: "en-ZA", timezoneId: "Africa/Johannesburg" },
  webServer: { command: `npx next start -p ${PORT}`, port: PORT, reuseExistingServer: true },
  projects: [
    { name: "setup", testMatch: /setup\.ts/ },
    { name: "desktop", testMatch: /pages\.spec\.ts/, use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } }, dependencies: ["setup"] },
    { name: "tablet", testMatch: /pages\.spec\.ts/, use: { ...devices["Desktop Chrome"], viewport: { width: 820, height: 1180 }, hasTouch: true }, dependencies: ["setup"] },
    { name: "mobile", testMatch: /pages\.spec\.ts/, use: devices["Pixel 7"], dependencies: ["setup"] },
    { name: "journeys", testMatch: /(residents|admin|roles|news|languages|maps|places|pay-account|city-slideshow|photos|homepage-order)\.spec\.ts/, use: { ...devices["Desktop Chrome"], viewport: { width: 1360, height: 900 } }, dependencies: ["setup"] },
    { name: "news on a phone", testMatch: /news\.spec\.ts/, use: devices["Pixel 7"], dependencies: ["setup"] },
    { name: "places on a phone", testMatch: /places\.spec\.ts/, use: devices["Pixel 7"], dependencies: ["setup"] },
    { name: "paying on a phone", testMatch: /pay-account\.spec\.ts/, use: devices["Pixel 7"], dependencies: ["setup"] },
    { name: "slideshow on a phone", testMatch: /city-slideshow\.spec\.ts/, use: devices["Pixel 7"], dependencies: ["setup"] },
    { name: "photos on a phone", testMatch: /photos\.spec\.ts/, use: devices["Pixel 7"], dependencies: ["setup"] },
    { name: "homepage order on a phone", testMatch: /homepage-order\.spec\.ts/, use: devices["Pixel 7"], dependencies: ["setup"] },
    { name: "maps on a phone", testMatch: /maps\.spec\.ts/, use: devices["Pixel 7"], dependencies: ["setup"] },
    { name: "languages on a phone", testMatch: /languages\.spec\.ts/, use: devices["Pixel 7"], dependencies: ["setup"] },
  ],
});
