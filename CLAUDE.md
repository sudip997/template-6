# CLAUDE.md — Template #6

## Project Overview

Build a premium, modern and elegant **Cybersecurity SaaS Landing Page** using Next.js, React, TypeScript and Tailwind CSS.

Design inspiration: [Kilo AI](https://kilo.ai/)

The visual direction should feel technical, developer-centric, trustworthy and minimal. Use coding-inspired typography, subtle technical details and a clean layout.

## 1. Design Philosophy

- Minimal, professional and developer-focused.
- Terminal-inspired aesthetic without making the entire website look like a terminal.
- Strong typography and generous whitespace.
- Clean layouts with subtle borders and structured grids.
- Avoid generic SaaS layouts and unnecessary decorative elements.
- Prioritize realistic cybersecurity product interfaces and dashboard previews.

## 2. Color System

### Primary Accent

- Signal Yellow: `#FFD600`

### Light Theme

- Background: `#F8F8F5`
- Surface: `#FFFFFF`
- Foreground: `#171717`
- Border: `#E5E5E0`
- Muted: `#6B6B6B`

### Dark Theme

- Background: `#101010`
- Surface: `#1B1B1B`
- Foreground: `#F5F5F5`
- Border: `#303030`
- Muted: `#A3A3A3`

### Additional Tokens
<<<<<<< HEAD

| Token         | Light     | Dark      | Use                                |
| ------------- | --------- | --------- | ---------------------------------- |
| `highlight`   | `#7A5D00` | `#FFD600` | Accent-colored text and thin icons |
| `destructive` | `#C81E1E` | `#FF6B6B` | Critical severity, failures        |
| `warning`     | `#B34700` | `#FF9A3D` | High severity, warnings            |
| `success`     | `#157038` | `#4ADE80` | Passed, resolved, healthy          |
=======
| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `highlight` | `#7A5D00` | `#FFD600` | Accent-colored text and thin icons |
| `destructive` | `#C81E1E` | `#FF6B6B` | Critical severity, failures |
| `warning` | `#B34700` | `#FF9A3D` | High severity, warnings |
| `success` | `#157038` | `#4ADE80` | Passed, resolved, healthy |
>>>>>>> 3d09d26da403a3a0741af39b292fc2ba294507fa

### Color Guidelines

- Use yellow for primary buttons, highlights, active states and important icons.
- Maintain dark text on yellow buttons in both themes.
- Avoid excessive yellow backgrounds.
- Do not introduce additional brand accent colors. Status colors are only for security states.
- Maintain accessible contrast in both themes.

## 3. Typography

- Primary font: JetBrains Mono.
- Use JetBrains Mono for headings, body text, navigation, buttons and technical labels.
- Use appropriate font weights and line heights to maintain readability.
- Use large, bold headlines with a technical editorial appearance.
- Avoid excessive letter spacing and overly compact body text.

## 4. Components & Styling

- Use neutral borders and subtle rounded corners.
- Prefer structured grids, bento layouts and clean card designs.
- Buttons should have clear hover and focus states.
- Use subtle shadows only when necessary.
- Keep icons minimal and consistent.
- Product previews should resemble real security dashboards, monitoring interfaces and developer tools.

## 5. Light & Dark Themes

- Support both light and dark themes throughout the website.
- Use `next-themes` or the existing theme infrastructure.
- Theme switching must work consistently across every section.
- Avoid hardcoded colors where theme-aware design tokens can be used.
- Both themes should feel intentionally designed, not simply inverted versions.

## 6. Animation

- Use Motion (`motion/react`) for meaningful interactions.
- Prefer subtle entrance animations, hover transitions and dashboard interactions.
- Avoid excessive animations, glowing effects and distracting backgrounds.
- Keep animations smooth and performance-friendly.

## 7. Development Guidelines

- Use reusable React components and clean TypeScript.
- Use Tailwind CSS for styling.
- Follow the existing project structure and installed dependencies.
- Use semantic HTML and accessible components.
- Ensure responsive layouts for mobile, tablet and desktop.
- Avoid unnecessary dependencies and duplicated code.

## 8. Content Direction

The fictional product is a cybersecurity platform focused on:

- Real-time threat monitoring.
- Vulnerability detection.
- Cloud infrastructure security.
- Automated security scanning.
- Compliance monitoring.
- Security integrations.

Use realistic, concise and professional SaaS copy.

## Important Instructions

- Maintain consistent design decisions across all sections.
- Do not redesign existing sections unnecessarily.
- Build sections individually rather than generating the entire website at once.
- Prioritize production-quality UI over unnecessary complexity.
- Every section must support both light and dark themes.

**Overall Goal:** Create a premium, modern and elegant cybersecurity SaaS template with a distinctive developer-centric identity, Signal Yellow accents and polished light/dark themes.
