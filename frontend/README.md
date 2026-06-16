# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# ToetsFlow

ToetsFlow is een webapplicatie ontwikkeld met React en Vite. Het systeem biedt studenten, docenten en beheerders de mogelijkheid om cursussen, examens en resultaten te beheren binnen één overzichtelijke omgeving.

## Functionaliteiten

### Studenten

- Cursussen bekijken
- Examens maken
- Resultaten bekijken
- Voortgang volgen

### Docenten

- Examens aanmaken
- Studenten beheren
- Resultaten beoordelen
- Rapportages bekijken

### Beheerders

- Gebruikers beheren
- Cursussen beheren
- Statistieken bekijken
- Systeeminstellingen beheren

## Gebruikte Technologieën

### Frontend

- React.js
- React Router DOM
- Tailwind CSS
- Lucide React Icons
- Vite

### Backend

- Laravel API
- MySQL Database
- JWT Authenticatie

## Installatie

### Repository clonen

```bash
git clone <repository-url>
cd toetsflow
```

### Dependencies installeren

```bash
npm install
```

### Development server starten

```bash
npm run dev
```

De applicatie wordt standaard gestart op:

```text
http://localhost:5173
```

## Build maken

Voor productie:

```bash
npm run build
```

Preview van de productieversie:

```bash
npm run preview
```

## Projectstructuur

```text
src/
├── assets/
├── components/
├── contexts/
├── hooks/
├── layouts/
├── pages/
├── services/
├── App.jsx/
├── index.css/
└── App.jsx
```

## Auteur

Najibee Maghsoody

MBO4 Software Developer
Technova College 15-06-2026
