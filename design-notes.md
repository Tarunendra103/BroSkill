# broskill: design notes

## Direction
Zoom-through opening (giant broskill wordmark the camera dives through) + B "Scroll the fix" story.
Palette changed to bone #F5F3EF, ink #141414, red #D42A25 (Dec 14). Green #1A6B3C only for good scores and results.
Tagline: Built by bros, made for brands.
Fonts: Funnel Display + Funnel Sans.
Signature moment: one sticky browser window that fixes a sample site as you scroll
(build, speed, redesign, automate).

## Principles
1. Show the work, don't describe it. The browser window carries the story.
2. Mint is rationed: main button, the climbing score, the active step. Nothing else.
3. Type carries hierarchy: Funnel Display 800 against 300, roughly 3x size jumps.
4. One moving thing at a time. The sticky window is the only scroll-driven motion.
5. Plain words. Every line says what broskill does or what happens next.

## Page plan
1. Nav: wordmark left; Work, Services, Team, Contact; "Get a free audit" button.
2. Hero (left-aligned 5/7 split): headline, one line of support, CTA + WhatsApp link.
   Right: the browser window, showing a dated sample site with a coral score of 38.
3. Scroll story (sticky window, 4 steps; a real sequence, so numbering is honest):
   Build, Speed (38 → 94), Redesign (old → new layout), Automate (form → sheet → WhatsApp).
4. Work: index list of projects (name, type, result), hover shows preview in the window frame.
5. Team: 4 people as a row of portraits + role + one-line "what I do", no cards.
6. How we work: 4 dated steps with honest timelines.
7. Contact: big headline, short form (name, website, what's wrong), WhatsApp.
8. Footer.

## QA rubric
| # | Criterion | How to verify |
|---|---|---|
| 1 | Tokens only | grep for stray hex/px outside tokens.css |
| 2 | Hero opens with the browser window and a real "before" site | 1280px screenshot |
| 3 | "Get a free audit" is the strongest element at 375 and 1280 | screenshots |
| 4 | No generic tells (anti-pattern list) | checklist |
| 5 | Typography: measure < 80ch, no widows, visible scale jumps | screenshots + zoom |
| 6 | No overflow at 375/768/1280/1920 | screenshot script |
| 7 | AA contrast, visible focus, keyboard path, reduced motion stops scroll animation | manual + script |
| 8 | Real copy, no filler words | read-through |
| 9 | No console errors, no layout shift | browser console |
| 10 | Sticky scroll story works on mobile (falls back to stacked steps) | 375px |
| 11 | Score climbs 38 → 94 tied to scroll position | manual |
