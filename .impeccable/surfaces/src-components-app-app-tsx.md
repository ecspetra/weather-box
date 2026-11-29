---
version: 1
slug: "src-components-app-app-tsx"
primary_target: "src/components/App/App.tsx"
related_targets: []
---

# WeatherBox main screen

Scope: the single-page app. Mode: Operate. Direction pinned by the user's reference image (~/Downloads/original-c59c7286b7fbca2d3056aa9705168b70.webp): giant rounded city card on top, everything below in the reference's style, colours and type.
Constraints: Lottie weather icons unchanged; Unsplash photos and the default cities list stay. No brand name, copy or assets from the reference.

## Direction contract

THESIS: The chosen city is a giant rounded photo card that fills the first viewport; the rest of the page is calm light-grey product UI built from white pills and rounded cards. Refuses the dark single-column list.

OWN-WORLD: Light grey ground #ececec, white pills and cards, near-black ink #151515 with soft grey #6b6b6b, slate-blue feature card #8ea6b2, a cyan accent #1aa3e8 only on circular arrow buttons and the active state, a dark pill #1b1b1b for the wordmark and "now". Figtree grotesk, medium weight, tight tracking at display sizes. Radii 36/26px, pills 999px. Thin dashed orbit lines. Section labels with bracketed superscript numbers.

STORY: Visitor sees the city photo, its name and temperature immediately, scans facts in the white panel, scrolls through hours, days and other cities, opens another city.

FIRST VIEWPORT: Giant rounded card with the city photo full-bleed. Top row of pills over the photo: dark wordmark pill, white search pill, white location pill. Centre: city name and temperature in large white type over a dashed orbit. Bottom-left: white panel with Lottie icon, conditions and fact chips. Bottom-right: white pill with local date and time.

FORM: User-pinned reference image, built as given; the pin beat the open roll. seed:febd9d4dd877b1dc

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
