# Rohit Borade — AutomationEdge RPA Developer Portfolio

A modern, responsive React + Vite portfolio featuring Framer Motion animations, an interactive AutomationEdge Process Studio workflow simulator, dark/light theme support, and single-file profile configuration.

## Quick Start

```bash
npm.cmd install
npm.cmd run dev
```

Build for production:

```bash
npm.cmd run build
```

## Customize With Rohit's Real Resume Details

1. **Edit one file:** Open `src/data/profile.js` and replace the marked placeholder values (contact details, metrics, experience timeline, projects, certifications, education, and social links).
2. **Assets in `public/`:** All images and PDFs live inside `public/`:
   - `public/myImage.jpeg` — Rohit's portrait photo (shown in Hero, About, and Resume Preview).
   - `public/Rohit_Borade_Resume.pdf` — Replace this empty (0-byte) file with the real PDF, then set `resumeAvailable: true` in `src/data/profile.js`. Clicking **View Resume** will then embed the real PDF directly (until then, it opens a clean, printable interactive resume preview).
3. **Hide the preview reminder:** Set `isTemplatePreview: false` in `src/data/profile.js`.
4. **Connect live contact form (optional):** Wire `handleSubmit` in `src/components/Contact.jsx` to Formspree, EmailJS, or your backend API.
