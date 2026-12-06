---
name: "Majalleh Nemooneh Editorial System"
description: "An editorial, minimal, and warm RTL design system for a modern Persian online magazine and article publishing platform."
---

## Overview

**مجله نمونه (Majalleh Nemooneh)** is a modern Persian (Farsi) online magazine and digital publishing platform. The design system prioritizes editorial clarity, generous whitespace, and strong typographic hierarchy so long-form journalism, technology essays, cultural commentary, and science features read effortlessly.

- **Style:** Minimalist editorial with warm paper-like surfaces (`#FAF9F6`), crisp near-black ink (`#111111`), and a single restrained deep terracotta accent (`#C2410C`).
- **Directionality:** Full Right-to-Left (`dir="rtl"`, `lang="fa"`). All navigation, grids, directional icons (arrows, chevrons), and text alignments are mirrored for RTL reading flow.
- **Restraint:** No gradients, no neon accents, no backdrop blur, and no visual clutter.

## Colors

The palette is anchored in warm off-white paper tones and deep charcoal ink, punctuated exclusively by deep terracotta for primary actions, active states, and category highlights.

- **Primary (`#C2410C`):** Deep terracotta used for primary buttons, active navigation indicators, and editorial accents.
- **Surface (`#FAF9F6`) & Surface Lowest (`#FFFFFF`):** Warm off-white page ground paired with pure white elevated article cards.
- **Ink (`#111111`):** Near-black primary text for maximum editorial legibility.
- **Neutral Dividers (`#E3E2E0`):** Thin hairline borders for section dividers and card framing.

```yaml
colors:
  accent: "#C2410C"
  light:
    primary: "#C2410C"
    on-primary: "#FFFFFF"
    primary-container: "#FFEDE8"
    on-primary-container: "#832600"
    secondary: "#59413A"
    on-secondary: "#FFFFFF"
    secondary-container: "#F4F3F1"
    on-secondary-container: "#2F312F"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FAF9F6"
    on-background: "#111111"
    surface: "#FAF9F6"
    surface-dim: "#DBDAD7"
    surface-bright: "#FAF9F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F1"
    surface-container: "#EFEEEB"
    surface-container-high: "#E9E8E5"
    surface-container-highest: "#E3E2E0"
    on-surface: "#111111"
    on-surface-variant: "#5E5F5D"
    outline: "#777775"
    outline-variant: "#E3E2E0"
    inverse-surface: "#1A1C1A"
    inverse-on-surface: "#FAF9F6"
  dark:
    primary: "#FFB59D"
    on-primary: "#5D1800"
    primary-container: "#832600"
    on-primary-container: "#FFDBD0"
    secondary: "#E1BFB5"
    on-secondary: "#412B24"
    secondary-container: "#292A29"
    on-secondary-container: "#E3E2E0"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#121412"
    on-background: "#E3E2E0"
    surface: "#121412"
    surface-dim: "#121412"
    surface-bright: "#383938"
    surface-container-lowest: "#0D0F0D"
    surface-container-low: "#1A1C1A"
    surface-container: "#1F201E"
    surface-container-high: "#292A29"
    surface-container-highest: "#343533"
    on-surface: "#E3E2E0"
    on-surface-variant: "#ABABA9"
    outline: "#91918E"
    outline-variant: "#2F312F"
    inverse-surface: "#E3E2E0"
    inverse-on-surface: "#1A1C1A"
```

## Typography

**Vazirmatn** is used across all headline and body roles, providing balanced Persian letterforms, open counters, and generous vertical rhythm. Line heights are tuned for Persian script (`1.3`–`1.4` for headings, `1.7`–`1.8` for body copy) so diacritics and ascenders never collide.

```yaml
typography:
  display-lg:
    fontFamily: "Vazirmatn"
    fontSize: 40px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Vazirmatn"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 40px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Vazirmatn"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Vazirmatn"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Vazirmatn"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Vazirmatn"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  article-body:
    fontFamily: "Vazirmatn"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Vazirmatn"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Vazirmatn"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Vazirmatn"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Vazirmatn"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop layouts use a **centered 1200px max-width container** with generous horizontal breathing room (`24px` page margin) and a 12-column CSS Grid. Sections are separated by `64px` vertical rhythm and thin `1px` dividers (`outline-variant`), while card grids use `24px` gutters.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is established primarily through whitespace, typographic scale, and thin `1px` hairline dividers (`outline-variant`). Cards sit on `surface-container-lowest` (`#FFFFFF`) with subtle ambient shadows (`0 2px 12px rgba(17, 17, 17, 0.04)`). The featured magazine issue cover uses a soft 3D book-style shadow to give physical print presence. No backdrop blurs or heavy drop shadows are used.

## Shapes

Cards, featured media frames, and primary containers use a consistent `12px` corner radius (`rounded-md`). Chips, badges, and author avatars use pill/circular radii (`rounded-full`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are understated and crisp. Hover states on article cards gently elevate or shift image scale slightly, and link/button color transitions resolve within `150ms`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Cultured, thoughtful, and journalistic. Clear contemporary Persian without clickbait or jargon.
- **Numbers & Dates:** Use Persian numerals (`۰-۹`) and Solar Hijri (Shamsi) dates (e.g., `۱۵ آذر ۱۴۰۵`) consistently across all articles, reading times, and issue numbers.
- **Actions:** Concise Persian verb phrases such as `مطالعه آنلاین`, `دانلود PDF`, `عضویت`, and `مشاهده همه مقالات`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
