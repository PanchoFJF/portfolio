# Portfolio personal

Sitio personal bilingüe (español / inglés) hecho con **Next.js**, **TypeScript** y **Tailwind CSS**, publicado en **Vercel**.

🌐 **En vivo:** https://francisco-fornari.vercel.app

## Cómo correrlo en tu compu

```bash
npm install
npm run dev
```

Abrí http://localhost:3000. Te redirige a `/es` o `/en` según el idioma de tu navegador.

## Cómo está organizado

```
src/
  proxy.ts                  # Redirige "/" a /es o /en según el navegador
  app/
    favicon.ico
    [lang]/                 # Carpeta dinámica: "lang" vale "es" o "en"
      layout.tsx            # Estructura común (<html>, fuentes, metadatos)
      page.tsx              # La página de inicio
      globals.css           # Estilos globales + Tailwind
      dictionaries.ts       # Carga los textos según el idioma
      dictionaries/
        es.json             # Textos en español
        en.json             # Textos en inglés
```

**Para cambiar un texto**, editá `es.json` y `en.json`; no hace falta tocar el código de la página.

## Scripts

| Comando         | Qué hace                                   |
| --------------- | ------------------------------------------ |
| `npm run dev`   | Servidor de desarrollo con recarga en vivo |
| `npm run build` | Compila la versión de producción           |
| `npm start`     | Sirve la versión compilada                 |
| `npm run lint`  | Revisa el código con ESLint                |
