# Akshita Pator — Developer Portfolio

A modern, responsive developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Lucide React**, and **Framer Motion**.

## Quick Start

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

## Customizing Placeholders

All personal details, links, experience dates, and project metadata are centralized in `src/data/portfolioData.js`. Search for `PLACEHOLDER` in that file to update:

1. **Email Address**: Update `PERSONAL_INFO.email`
2. **LinkedIn URL**: Update `PERSONAL_INFO.linkedin`
3. **GitHub & Project Repository URLs**: Verify `PERSONAL_INFO.github` and each project's `githubUrl` (and set `liveDemoUrl` when deployed)
4. **Internship Dates**: Update `duration` fields in `EXPERIENCES`
5. **Resume PDF**: Replace `public/Akshita_Pator_Resume.pdf` with your final resume PDF
6. **Profile Photo**: Replace `public/profile.jpeg` if you want to update your headshot

## Deployment

### Vercel / Netlify
1. Push this repository to GitHub.
2. Import the repository in Vercel or Netlify.
3. Use the default Vite settings:
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
