# Ecomitra - Premium eCommerce Application

A modern, fully responsive, and performance-optimized eCommerce Single Page Application (SPA) built with React and Vite.

## 🚀 Features

- **Dynamic Product Catalog**: Real-time search and category filtering.
- **Shopping Cart**: Persists data to LocalStorage, with quantity management.
- **Checkout Flow**: Simulated checkout process with form validation and success animation.
- **Dark Mode**: Fully supported dark/light theme toggle.
- **Responsive Design**: Mobile-first architecture using CSS Modules and CSS Variables.
- **Performance**: Lazy loading images, optimized re-renders, and fast state management.

## 🛠️ Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: CSS Modules, CSS Variables (No external UI libraries for core styles)
- **Routing**: React Router DOM v6
- **Icons**: Lucide React
- **State Management**: React Context API

## 🏃‍♂️ Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository (or extract the project folder):
   ```bash
   cd E-commerce
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:5173`.

## 📦 Deployment

### Vercel (Recommended)

1. Create a GitHub repository and push this code.
2. Login to Vercel and import the project.
3. Vercel will automatically detect Vite and set the build settings (`npm run build`).
4. Click **Deploy**.

### Netlify

1. Drag and drop the `dist` folder (created after running `npm run build`) to Netlify Drop, or connect via Git.
2. Build Command: `npm run build`
3. Publish Directory: `dist`

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/          # Reusable UI atoms (Button, etc.)
│   └── shared/      # Feature components (Navbar, CartSidebar, etc.)
├── contexts/        # Global State (Cart, Theme)
├── data/            # Mock Data
├── pages/           # Route Views (Home, Checkout)
└── styles/          # (Global styles in index.css)
```
