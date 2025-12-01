# Resume Website

A modern, bilingual resume website built with React, TypeScript, and Vite.

## Features

- 🌍 Bilingual support (Estonian/English) with language toggle
- 🎨 Modern, clean design with animations
- 📄 Printable CV version
- 🚀 Fast static site generation
- 📱 Responsive design

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
  app/
    routes/      # Page components (HomePage, PrintPage)
    providers/   # React context providers (Language, Theme)
    App.tsx      # Main app component with routing
  components/
    layout/      # Layout components (Nav, Footer)
    sections/    # Content sections (Hero, Summary, Experience, Skills, etc.)
    common/      # Shared/common components
  data/          # JSON resume data and getResume() function
  domain/        # TypeScript type definitions
  styles/        # Global styles and CSS variables
  utils/         # Utility functions (i18n helpers)
```

## Deployment

The site is configured for GitHub Pages deployment via GitHub Actions.

### Setup

1. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Select "GitHub Actions"

2. **Custom Domain** (optional):
   - Add a `CNAME` file in the `public/` folder with your domain: `cv.mäekask.ee`
   - Configure DNS records for your domain to point to GitHub Pages
   - GitHub will automatically detect and configure the custom domain

3. **Deploy**:
   - Push to `master` branch
   - The workflow will automatically build and deploy to GitHub Pages
   - Site will be available at `https://kartuludus.github.io` and `https://cv.mäekask.ee`


