# Personal Portfolio

A responsive React portfolio built with the existing Vite setup. Personal content is kept in
`src/data/portfolioData.js`, so you can update your details without changing the section components.

## Start the development server

```bash
npm run dev
```

## Customize your portfolio

Edit `src/data/portfolioData.js` to add your name, introduction, skills, projects, experience,
education, certifications, achievements, and contact links. Keep projects, certifications, and
achievements as empty arrays until you are ready to add real entries. Replace the neutral photo
placeholder by adding your image path to `profile.image` (for example, `/images/profile.jpg`).
Project and certification entries can also include an `image` path.

The theme follows the visitor's system preference until they choose a theme. Their choice is saved
in local storage.
