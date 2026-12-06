# WeatherBox

A weather app built with React, TypeScript and Redux Toolkit. It shows the current
weather, a 24-hour temperature chart and a 5-day forecast, with a photo of each city.

**Live demo:** https://weather-box.yuliia-tkachenko.dev/

![WeatherBox, desktop](docs/screenshots/desktop.jpg)

## Features

- **Current conditions:** temperature, humidity, wind, pressure, air quality, sunrise and sunset.
- **The next 24 hours:** a temperature chart in 3-hour steps, with the high and low marked.
- **The days ahead:** daily cards with day and night temperatures, humidity and wind.
- **Elsewhere right now:** a grid of world cities showing their local time and current weather.
- **City search:** finds places by name through the OpenWeather Geocoding API.
- **My location:** uses the browser's geolocation and falls back to London when access is denied.
- **City photos** come from Unsplash, with a bundled fallback image if a photo can't be loaded.
- **Animated weather icons** use Lottie.
- **Responsive and accessible:** works from mobile to desktop and includes a skip link.

<p align="center">
  <img src="docs/screenshots/mobile.jpg" alt="WeatherBox, mobile" width="300">
</p>

<details>
<summary>Full page screenshot</summary>

![WeatherBox, full page](docs/screenshots/desktop-full.jpg)

</details>

## Tech stack

| Area      | Tools                                                                 |
|-----------|-----------------------------------------------------------------------|
| UI        | React 19, TypeScript, SCSS Modules, `clsx`                            |
| State     | Redux Toolkit, React Redux                                            |
| Animation | `@lottiefiles/react-lottie-player`                                    |
| Data      | [OpenWeather API](https://openweathermap.org/api), [Unsplash API](https://unsplash.com/developers) |
| Tooling   | Vite, Vitest                                                          |

## Project structure

```
src/
├── api/          # OpenWeather and Unsplash clients and the shared fetch helper
├── assets/       # Lottie weather icons and the fallback city image
├── components/   # App, Header, CurrentForecast, HourlyStrip, DailyList, CityList, ui/
├── hooks/        # city search, geolocation, forecast requests, image loading
├── store/        # Redux slices (forecast, cities)
├── styles/       # global styles and SCSS mixins
├── utils/        # forecast aggregation, chart geometry, time and units helpers
└── config.ts     # API endpoints, default location, the list of world cities
```

## Getting started

### Prerequisites

- Node.js 26 or newer, with npm (`.nvmrc` pins it, so `nvm use` picks it up)
- A free [OpenWeather](https://home.openweathermap.org/users/sign_up) API key (required)
- An [Unsplash](https://unsplash.com/oauth/applications) access key (optional; without it the app shows the fallback image)

> A new OpenWeather key can take up to a couple of hours to activate. Until then, requests return `401 Unauthorized`.

### 1. Clone and install

```bash
git clone git@github.com:ecspetra/weather-box.git
cd weather-box
npm install
```

### 2. Configure environment variables

Copy the example file and fill in your keys:

```bash
cp .env.example .env.local
```

```dotenv
REACT_APP_OPENWEATHER_API_KEY=your_openweather_key
REACT_APP_UNSPLASH_ACCESS_KEY=your_unsplash_access_key
```

`.env.local` is in `.gitignore`, so it is never committed. Vite embeds these
values in the JavaScript bundle at **build time**, so restart the dev server or rebuild
after you change them. Anyone who opens the site can read the keys, so use keys meant for
client-side use and restrict them in each provider's dashboard where possible.

### 3. Run locally

```bash
npm start
```

The app opens at http://localhost:3000/weather-box/.

## Scripts

| Command             | Description                                         |
|---------------------|-----------------------------------------------------|
| `npm start`         | Starts the development server with hot reload       |
| `npm test`          | Runs the Vitest tests once                          |
| `npm run test:watch` | Runs the tests in watch mode                       |
| `npm run typecheck` | Type-checks the project with `tsc --noEmit`         |
| `npm run build`     | Type-checks, then creates a production build in `build/` |
| `npm run preview`   | Serves the production build locally                 |
| `npm run deploy`    | Builds the app and publishes `build/` to GitHub Pages |

## Deployment

The production build is a static site, so any static host or web server can serve it.

> **Base path:** `vite.config.ts` defaults the base to `/weather-box/` (the GitHub Pages path),
> so the build expects to be served from `/weather-box/`. To serve it from the root of a
> domain, build with `PUBLIC_URL=/ npm run build`.

### Option A: GitHub Pages

```bash
npm run deploy
```

This runs `npm run build` and then pushes `build/` to the `gh-pages` branch with `gh-pages`.
For the build to work, the API keys must be in `.env.local` (or `.env.production.local`)
on the machine that runs the command.

### Option B: Your own server (nginx)

1. Copy the project to the server and install dependencies:

   ```bash
   git clone git@github.com:ecspetra/weather-box.git /var/www/weather-box
   cd /var/www/weather-box
   npm ci
   ```

2. Create `.env.production.local` with the two `REACT_APP_*` keys shown above.

3. Build the app:

   ```bash
   npm run build
   ```

   On small servers (about 1 GB of RAM) the build can run out of memory. Add swap, or build
   locally and upload `build/`.

4. Point nginx at the build output. Here is a minimal server block for an app served at the
   domain root (build with `PUBLIC_URL=/`):

   ```nginx
   server {
       listen 80;
       server_name weather.example.com;

       root /var/www/weather-box/build;
       index index.html;

       location / {
           try_files $uri /index.html;
       }

       location /assets/ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```

5. Reload nginx and add HTTPS, for example with Certbot:

   ```bash
   sudo nginx -t && sudo systemctl reload nginx
   sudo certbot --nginx -d weather.example.com
   ```

To deploy an update, run `git pull && npm ci && npm run build` on the server. nginx serves
the new files at once, so it needs no restart.

## Credits

- Weather data: [OpenWeather](https://openweathermap.org/)
- Photos: [Unsplash](https://unsplash.com/)
- Favicon font: [Urbanist](https://github.com/coreyhu/Urbanist) (SIL Open Font License 1.1)
