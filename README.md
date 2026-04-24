# Aero Weather

Aero Weather is a beautifully minimal, highly responsive weather forecasting application built with React and Vite. It embraces a clean UI philosophy—eschewing heavy gradients and glassmorphism in favor of crisp typography, solid colors, and subtle, dynamic background effects that react to current weather conditions.

## Features

- **Real-Time Weather Data:** Fetches up-to-date current weather conditions (temperature, humidity, wind speed) and provides a comprehensive 7-day forecast.
- **Dynamic Theming:** Automatically adjusts the application's color palette based on the time of day and the specific weather condition (e.g., clear, cloudy, rainy, snowy).
- **Subtle Background Effects:** Features an elegant, slowly floating background icon (such as a sun, moon, or clouds) that scales massively behind the interface to reflect the current weather state without cluttering the UI.
- **City Search & Geocoding:** Search for any city worldwide with instant auto-suggestions.
- **Minimalist Aesthetic:** Clean interfaces, readable typography, and smooth CSS transitions ensure a premium user experience.

## Tech Stack

- **[React 18](https://reactjs.org/)** - Core frontend library used for building the component-based architecture.
- **[Vite](https://vitejs.dev/)** - Next-generation frontend tooling for an extremely fast development server and optimized production builds.
- **[Lucide React](https://lucide.dev/)** - Provides beautiful, crisp, and consistent SVG icons for the weather states and UI elements.
- **Vanilla CSS** - Used to craft a bespoke, lightweight design system utilizing CSS variables (`:root`) for instant theme switching and custom keyframe animations.

## APIs Used

This application relies entirely on free, open APIs that do not require authentication keys:
- **[Open-Meteo Weather Forecast API](https://open-meteo.com/)**: Supplies the core weather data, including current temperatures, weather codes, and 7-day forecasting.
- **[Open-Meteo Geocoding API](https://open-meteo.com/)**: Enables the search functionality, translating city names into accurate latitude and longitude coordinates.

## Getting Started

Follow these instructions to get a local copy of the project up and running.

### Prerequisites

- [Node.js](https://nodejs.org/) (v16.0 or higher recommended)
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/aero-weather.git
   ```

2. Navigate to the project directory:
   ```bash
   cd "aero-weather"
   ```

3. Install the dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and navigate to the local URL provided by Vite (usually `http://localhost:5173`).

## Design Philosophy

Aero Weather was designed with a strict adherence to minimalism. By avoiding trendy visual effects like glassmorphism and heavy drop shadows, the app remains incredibly fast and ensures the weather data is the primary focus. The background effects rely on a single, low-opacity SVG icon that animates smoothly via CSS, ensuring high framerates without visual clutter.
