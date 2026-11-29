---
name: WeatherBox
description: One giant rounded city card, then calm light-grey product UI made of white pills and rounded cards.
colors:
  bg: "#ececec"
  card: "#ffffff"
  ink: "#151515"
  ink-soft: "#6b6b6b"
  slate: "#8ea6b2"
  slate-deep: "#4f6b78"
  accent: "#1aa3e8"
  dark: "#1b1b1b"
  photo-wait: "#dcdcdc"
  rule: "rgba(21, 21, 21, 0.12)"
  tint: "rgba(21, 21, 21, 0.05)"
typography:
  display:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 9vw, 7.5rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.04em"
  statement:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 6vw, 5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  figure:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 500
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
  caption:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
rounded:
  pill: "999px"
  xl: "36px"
  card: "26px"
  circle: "50%"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "72px"
  "9": "112px"
  gutter: "clamp(12px, 3vw, 40px)"
components:
  pill-wordmark:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.card}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 16px 0 24px"
  pill-search:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 48px 0 40px"
  pill-action:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 16px"
  arrow-button:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.accent}"
    rounded: "{rounded.circle}"
    size: "36px"
  arrow-button-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.card}"
  hero-card:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.card}"
    rounded: "{rounded.xl}"
    height: "clamp(560px, 88vh, 820px)"
  day-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "24px"
  day-card-feature:
    backgroundColor: "{colors.slate}"
    textColor: "{colors.ink}"
  hour-capsule:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    padding: "16px 8px 24px"
  hour-capsule-now:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.card}"
  city-card:
    backgroundColor: "{colors.photo-wait}"
    rounded: "{rounded.card}"
  chip:
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  icon-disc:
    backgroundColor: "{colors.slate}"
    rounded: "{rounded.circle}"
---

# Design System: WeatherBox

## Overview

**Creative North Star: "The City Card"**

The page opens on one giant rounded photograph of the chosen city that fills the first viewport. The city name sits huge and white in the middle, ringed by a thin dashed orbit, and every control floats on the photo as a pill: a dark wordmark, a white search field, a white location button, a white facts panel, a white time pill. Below the card the page turns into quiet product UI on a light grey ground: white rounded cards and capsules, one slate-blue feature card, near-black type.

Density is relaxed. Sections are separated by generous vertical space (72px), and a section is recognised by a large medium-weight sentence title, sometimes with a small pill set into the line. The page has almost no colour of its own. Colour comes from the city photographs and from one slate-blue tone behind every animated Lottie weather icon. Cyan is reserved for interaction.

The system is flat. Depth comes from photo versus paper and from white on grey, not from shadows.

**Key Characteristics:**
- One giant rounded photo card (36px corners) carries the current city, with pills floating over it.
- Light grey ground, white pills and cards, near-black ink.
- Every Lottie weather icon sits on a slate-blue disc.
- Figtree at medium weight, tightly tracked at display sizes.
- Cyan appears only on interaction: arrow buttons, focus, caret, selection.
- Inline pills (an icon or a photo) set inside display sentences.

## Colors

A near-neutral, light palette. The photographs supply the colour, slate-blue is the house tone, and cyan signals interaction.

### Primary
- **Signal Cyan** (accent): the arrow inside the dark circular "open city" buttons, which fill solid cyan on hover. Also the focus outline, text caret, text selection and the search busy spinner. Never a fill for cards or large areas.

### Secondary
- **Harbour Slate** (slate): the disc behind every Lottie weather icon, the inline icon pill in headlines, the hero's fallback colour before the photo loads, and the background of one feature card per row (today in the five-day list).
- **Deep Harbour Slate** (slate-deep): the icon disc inside the slate feature card, so the icon still has a disc that stands out from the card.

### Neutral
- **Pale Concrete** (bg): the page ground, and the highlight for the active search option.
- **Paper White** (card): pills, cards, panels, capsules. White on the grey ground is the system's main way of separating surfaces.
- **Graphite Ink** (ink): all body and display type on light surfaces.
- **Muted Graphite** (ink-soft): secondary text: dates, fact labels, descriptions, placeholders, footer meta.
- **Night Pill** (dark): the wordmark pill, the current-hour capsule, arrow button bodies, the skip link.
- **Photo Wait Grey** (photo-wait): the surface behind a city photo while it loads (city cards, hero placeholder).
- **Hairline** (rule): 1px chip outlines, row dividers, footer rule, spinner tracks.
- **Wash** (tint): hover wash on small outlined controls.

### Named Rules
**The Cyan Is a Verb Rule.** Cyan marks only things you can act on, or the state of acting (arrow buttons, focus, caret, selection, progress). If a static surface turns cyan, it is wrong.

**The Slate Disc Rule.** Every Lottie weather icon sits on a circular slate disc (deep slate when the surrounding surface is already slate). The icons are fixed assets and never get restyled, so the disc is what ties them to the page.

**The One Feature Rule.** In a row of white cards, one card at most (the current or most relevant item) changes surface: slate for day cards, Night Pill dark for hour capsules.

## Typography

**Display Font:** Figtree (with system-ui, sans-serif)
**Body Font:** Figtree (with system-ui, sans-serif)

**Character:** A single friendly grotesk. Display sizes use medium weight with tight negative tracking. Figures are tabular across the whole app, so temperatures and times line up.

### Hierarchy
- **Display** (500, clamp(3.5rem, 9vw, 7.5rem), 0.95): the city name on the hero card, in white. The country code is a small superscript at 0.22em.
- **Statement** (500, clamp(2.5rem, 6vw, 5rem), 1): the closing footer sentence, max 17ch, with an inline photo pill.
- **Headline** (500, 2.75rem, 1.1, -0.03em): section titles written as plain sentences ("The days ahead"). Drops to 1.75rem below 760px.
- **Figure** (400, 3.5rem, 1, -0.04em): the big temperature on day cards.
- **Title** (500, 1.75rem, -0.02em): hourly temperatures; the hero temperature on phones.
- **Body** (400, 1rem, 1.45): default running text.
- **Label** (600, 0.875rem): text inside pills, fact values, option names. Fact keys use the same size at 400 in Muted Graphite.
- **Caption** (500, 0.75rem): text inside outlined chips.

### Named Rules
**The Sentence Title Rule.** A section is named by a plain sentence in Headline type. No uppercase labels, eyebrows or kickers above it.

**The Inline Pill Rule.** A display sentence may hold one rounded pill set into the line at 0.95em tall: a weather icon on slate or a cropped city photo. Only one per sentence, and it is always decorative (`aria-hidden`).

## Layout

A single centred column, max 1320px, with fluid side padding (`gutter`: 12px to 40px). The hero card spans the full column. The sections below it are inset a further 16px so their edges sit inside the card's curve, and they are spaced 72px apart, with 24px between a title and its content.

- **Header overlay:** on desktop the pill row is absolutely positioned 16px inside the hero card (wordmark left, search centre up to 420px, location right). Below 760px it leaves the photo and stacks above the card, and the search pill drops to its own full-width row.
- **Hourly:** eight equal capsules in a grid (min 96px each) that scrolls sideways when narrow.
- **Days:** auto-fit cards (min 220px). Below 760px they collapse into one white card of compact rows with hairline dividers, and the feature row keeps its slate fill.
- **Cities:** three columns, two below 900px. An odd last card spans the full row at 16:9 so it doesn't sit alone. Cards are 4:5.
- **Gaps** between siblings in a grid are 12px.

## Elevation & Depth

Flat. Surfaces are separated by tone (white on grey, white on photo, dark against white) and by the photo-versus-paper split. Two exceptions, both functional: the search results panel is the only floating layer and gets the system's one shadow, and pills over photos use translucent frosted fills.

### Shadow Vocabulary
- **Dropdown** (`box-shadow: 0 16px 40px -16px rgba(21, 21, 21, 0.25)`): the search results panel only.

### Named Rules
**The Flat Paper Rule.** Cards and pills never have a resting shadow. Only a layer that floats over content (the search dropdown) gets one.

**The Frost-on-Photo Rule.** Translucent fills with a backdrop blur are used only on top of photographs: the hero temperature pill (white at 22%, 10px blur) and the city-card time pill (ink at 55%, 8px blur).

## Shapes

Everything is rounded, and the radius depends on scale. The hero card is 36px (28px on phones), cards and city cards are 26px, inner panels are about 22 to 30px, and every control, chip, label and inline title pill is a full pill (999px). Icon holders and arrow buttons are perfect circles. Hour capsules are tall rounded capsules (60px radius). The one decorative line is the hero's dashed orbit: a 1.2px white circle at 55% opacity, dashed 10/10, with one solid white dot on it.

**The Nested Curve Rule.** A surface inside a rounded surface has a smaller radius and an even inset (16px for panels and pills on the hero card, 12px on city cards).

## Components

### Buttons
- **Shape:** full pill (999px) at 44px tall, or a circle for icon-only buttons.
- **Wordmark pill:** Night Pill fill, white 1.25rem semibold text.
- **Action pill (My location):** white fill, 16px line icon plus Label text. Hover shifts to #f6f6f6. Below 760px it becomes a 44px circle and the text is visually hidden.
- **Arrow button:** a 36px Night Pill circle with a cyan arrow. On hover or focus of its card it fills cyan, the arrow turns white, and it rotates -30deg over 0.25s on the out-expo ease. Reduced motion removes the rotation.
- **Close (small):** a 28px transparent circle with a hairline border; hover adds the Wash.
- **Focus:** a 2px cyan outline offset 3px, everywhere.

### Chips
- **Style:** transparent, 1px hairline outline, pill, Caption type, 4px by 12px. Used for day facts (night temperature, wind, humidity). On the slate feature card the outline darkens to ink at 30%.

### Cards / Containers
- **Hero card:** 36px corners, full-bleed photo with a top-and-bottom dark gradient scrim so the white type stays readable. The photo fades in over 0.9s from scale 1.03. The facts panel (white, 30px corners) sits bottom left with the icon disc and a three-column fact grid; the time pill sits bottom right.
- **Day card:** white, 26px, 24px padding, weekday plus date, icon disc plus Figure temperature, description, chips.
- **Hour capsule:** white, 60px radius, time, 56px icon disc, Title temperature. The current hour is Night Pill.
- **City card:** a 4:5 photo with 26px corners. Frosted time pill top left, icon disc top right, and a white label pill along the bottom with the name, temperature and arrow button. Hovering scales the photo to 1.04.
- **Notice:** a white rounded box (18px) with Label-size text and a small close circle.

### Inputs / Fields
- **Search pill:** white, 44px, a 16px search icon inset left in Muted Graphite, cyan caret. Focus adds a 2px cyan outline. Results drop into a white 22px panel (the only shadowed surface). The active option is a pill in Pale Concrete. Loading, empty and error states are written as plain sentences in Muted Graphite.

### Navigation
- The header pill row is the only navigation: wordmark (home), search, location. A skip link (a Night Pill) appears on focus.

### Signature: Inline Title Pill
A pill sized in em units and set inline inside a Headline or Statement sentence: either a slate pill with the current Lottie icon, or a cropped city photo.

## Do's and Don'ts

### Do:
- **Do** put the chosen city in one giant rounded photo card (36px) at the top, with the controls floating on it as pills.
- **Do** separate surfaces with white on Pale Concrete; keep cards flat.
- **Do** set every Lottie weather icon on a slate circle and leave the icon files untouched.
- **Do** keep cyan to interaction: arrow buttons, focus outlines, caret, selection, progress.
- **Do** title sections with a plain Headline sentence; one inline pill is allowed.
- **Do** use full pills for controls, labels and chips, and nest smaller radii inside larger ones.
- **Do** keep figures tabular and temperatures in medium or regular Figtree with tight tracking.

### Don't:
- **Don't** add resting shadows to cards or pills; the dropdown is the only shadowed layer.
- **Don't** fill cards or large areas with cyan.
- **Don't** put uppercase eyebrows, kickers or numbered labels above section titles.
- **Don't** use frosted translucent fills on plain grey or white; frost only over photographs.
- **Don't** give more than one card in a row the feature surface.
