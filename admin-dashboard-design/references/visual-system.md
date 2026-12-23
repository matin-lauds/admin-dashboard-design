# Visual system

| Token | Default | Role |
|---|---|---|
| Deep | #0F0F10 | sidebar |
| Canvas | #141415 | workspace |
| Card | #19191B | main surfaces |
| Raised | #232325 | hover, active and controls |
| Border | rgba(255,255,255,.08) | separators |
| Strong border | rgba(255,255,255,.14) | inputs, controls |
| Text | #EDEDED | primary |
| Secondary | #A1A1A6 | normal metadata |
| Muted | #85858B | non-critical supporting copy; check contrast |
| Green | #4CC38A | healthy/success |
| Amber | #F59E0B | warning |
| Red | #E5484D | failure/danger; use lighter text on dark |
| Easing | cubic-bezier(.22,1,.36,1) | subtle transitions |

Use system sans for data, controls, numerals and tables; optional system serif for section headings if already established. No embedded fonts or brand images. Use tabular numerals and monospace for short identifiers. Typical sizes: title 24px, section 15–17px, KPI 36px, body 14px, metadata 12–13px. Avoid low contrast for actionable text.

Desktop: 236px sticky sidebar, 1240px maximum content width, 32px/40px top/horizontal workspace padding, 72px bottom. Nav rows 36px, 16px line icons 1.5px stroke. Main cards 12px radius, 20–24px padding, 16px grid gaps. Controls 8px radius, 34–36px high; compact actions 28–30px on desktop, increase touch hit targets. Pill labels have aligned 26px height and minimum width, adapt to translation length.

Overview uses three KPI cards and two-column resource cards. Nested metrics have 11px radius, 13–15px padding, 25px values. Bars 8px thick, rings 88px with a 7px stroke. Use a neutral track and visible values alongside graphics. Warn at 65%, danger at 85% only if appropriate to the metric. Unknown/zero-limit is unknown, not zero usage. Display actual overage even if chart caps at 100%.

At 960px collapse resource grid; 900px sidebar becomes horizontally scrolling sticky top nav and KPI grid stacks. Detail stats become two columns; at 640px wrap toolbar/action rows and stack nested metrics. At 480px test rings and translations; wrap rather than clip. Provide horizontal scroll within tables only, not the whole page.

Motion: 140ms hover, 180ms toast fade/slide, 240–280ms bar/ring change. No heavy blur, glass highlights or unnecessary animated shadows. Honor prefers-reduced-motion; visible focus, logical tab order and adequate contrast are mandatory.
