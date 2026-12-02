# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary audience: recruiters, clients and peers viewing the author's portfolio. They open the live link, look for a few seconds to a few minutes, and judge design and front-end craft. The app must still work fully as a real weather tool, because a portfolio visitor will try it: allow geolocation, search a city, read the forecast.

## Product Purpose
WeatherBox shows the weather forecast for the visitor's location (falling back to a default city) and lets them switch to any city via search. Success: a visitor understands the current weather in one glance and leaves with a clear impression of design quality.

## Capabilities and Constraints
- React 18 + TypeScript + Tailwind CSS (CRA), Redux Toolkit; data from OpenWeather (current, 5-day/3-hour forecast, air quality) and Unsplash (city photos).
- Current city: temperature, description, sunrise/sunset, humidity, pressure, wind speed, air quality, next 3-hour steps, 5 days split into day/night.
- City search in a modal; list of default cities with photo, temperature and description at the bottom.
- Units are metric (°C, hPa, km/h).
- Deployed to GitHub Pages / weather-box.yuliia-tkachenko.dev.

## Brand Commitments
- Animated Lottie weather icons (`src/assets/weather-icons/icon-*.json`, `index.ts`) are fixed and must not be changed or replaced.
- Unsplash city photography stays part of the experience.
- The default cities list stays on the page.
- Credit: designed and developed by Yuliia Tkachenko.

## Evidence on Hand
Screenshots of the previous design: `public/assets/images/screenshot-1..4.png`. No testimonials or usage data.

## Product Principles
1. Weather reads first: current temperature and conditions are legible in under a second.
2. The city is the hero: the place, via its photo and name, gives each visit its character.
3. Real tool, portfolio polish: every interaction (search, loading, geolocation denial) is finished, not demo-grade.
