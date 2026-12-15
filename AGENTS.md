# Repository Guidelines

## Project Overview

One Small Step · Engineering is a Chinese-language
engineering blog built with Astro and AstroPaper.

The site is deployed under `/engineering/`.

## Development

- Use Node.js 22+.
- Use pnpm 10.x.
- Install dependencies with `pnpm install`.
- Start the development server with `pnpm dev`.
- Run production checks with `pnpm run lint`,
  `pnpm run format:check`, and `pnpm run build`.

## Content

- Write technical articles in `src/content/posts/`.
- Write standalone pages in `src/content/pages/`.
- Keep the current site language as Simplified Chinese.
- Prefer practical engineering experience over generic tutorials.
- Document technical decisions, trade-offs, and lessons learned.

## Configuration

- `astro.config.ts`: Astro configuration and base path.
- `astro-paper.config.ts`: site metadata and theme features.
- `src/i18n/lang/zh-CN.ts`: Chinese UI translations.

## Conventions

- Follow the existing Prettier configuration.
- Use Conventional Commits.
- Do not commit generated files, build artifacts, or secrets.
- Preserve the `/engineering/` base path when changing routes,
  assets, or deployment configuration.
