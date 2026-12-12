# Prakash Chakali — Software Engineer Portfolio

A clean, production-quality personal portfolio for **Prakash Chakali**, Software Engineer specializing in Java Backend Development and Full-Stack Engineering.

Built strictly with **HTML5**, **CSS3**, and **Vanilla ES6+ JavaScript** — zero frameworks, zero build steps, and zero heavy animation libraries.

## Structure

```
Portfolio_Assessment/
├── index.html
├── robots.txt
├── sitemap.xml
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── config.js
│   ├── main.js
│   ├── navigation.js
│   ├── animations.js
│   └── interactions.js
└── assets/
    ├── icons/
    │   └── favicon.svg
    └── documents/
        └── Prakash_Chakali_Resume.pdf
```

## Configuration

Update `js/config.js` to configure:
- `availability.isAvailable`: Toggle the availability indicator (`false` by default).
- `profiles.linkedin` / `profiles.github`: Add your LinkedIn and GitHub profile URLs.
- `projects.<id>.repoUrl`: Add GitHub repository URLs for each project.

## Local Preview

Serve the directory with any static HTTP server (ES modules require HTTP rather than `file://`), for example:

```bash
npx serve .
```
