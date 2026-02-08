# Base Playwright

Arquetipo base para automatización con Playwright y un flujo de login.

## Requisitos
- Node.js LTS

## Configuración
1. Copia .env.example a .env y completa BASE_URL, USERNAME y PASSWORD.
2. Ajusta los selectores en pages/LoginPage.ts según tu sitio.
3. (Opcional) Ajusta la ruta de login si no es /login.

## Ejecución
- npm install
- npx playwright install
- npm test

## Estructura
- pages: page objects
- tests: pruebas
- utils: utilidades
