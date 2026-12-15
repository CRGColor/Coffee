The Coffee Journal — Project Presentation
Dec 14, 2026 · @Color
Overview
The Coffee Journal is a hand-built specialty coffee magazine site — no Wix, no Squarespace, no page-builder of any kind, just semantic HTML, hand-written CSS and vanilla JavaScript. It began as a school assignment built in stages (HTML → CSS → JavaScript → final polish); the brief allowed a drag-and-drop site builder for the last stage, and this project skips that on purpose, aiming to double as a real portfolio piece.
The copy is written throughout in a former barista's voice — real brew ratios, real tasting notes, not stock-photo café language.
Build Process
Stage
Status
What happened
1. HTML
Done
Semantic structure — header/nav/main/section/article/figure/footer, dl/dt/dd for tasting notes
2. CSS
Done
Palette, type scale, responsive layout, Flexbox for nav, Grid for card layouts
3. JavaScript
Done
Flip cards, Roast Guide, preference quiz, newsletter/contact confirmations, nav toggle, scrollspy, video embeds — all progressive enhancement
4. Final polish
In progress
Typography upgrade, hero redesign, accessibility pass, multi-page expansion

Site Map
Four HTML files share one hand-duplicated header, nav and footer — no templating, no build step. index.html is a single-page cover; the other three are standalone pages reached from the nav's second row.
Every page's nav links back to index.html's anchors; the Brewing section's method cards link straight into their matching Brew Guides entry.
Design System
Five core brand colors, set as CSS custom properties, carry the palette — warm and earthy, never hardcoded in a rule. Headings run in Fraunces (a characterful display serif), body text in Karla (a clean humanist sans), both loaded from Google Fonts with system fallbacks so the page still renders offline.
Token
Hex
Role
--color-background
#F4EFE6
Warm ivory background
--color-primary
#38291F
Espresso — body text, dark surfaces
--color-secondary
#8F6648
Caramel accent — links, buttons, active states
--color-accent
#647058
Olive secondary accent
--color-sand
#D6C3A5
Borders, soft dividers
Caramel and olive were deepened from their original values (#A47750, #75816A) during the Stage 4 accessibility pass — the originals failed WCAG AA text contrast (about 3.4:1 and 3.6:1) against the ivory background. Same hues, just richer.
Interactive Features
Every feature had to earn its place — no JavaScript added just to show off JavaScript.
Feature
What it does
Web-platform concept
Flip cards (Origins, Tasting Room)
Click a card to reveal a brew match or tasting example on its back
CSS 3D transforms (rotateY, backface-visibility) driven by a button's own aria-pressed
Roast Guide
Pick a roast level; an SVG bean recolors and a progress marker moves
CSS custom properties swapped per data-roast attribute
Preference quiz
Three questions tally to a flavor profile and recommend an origin and method
Native radio groups + FormData, no framework
Newsletter / Contact forms
Native validation runs first; a JS confirmation replaces the form
checkValidity() / reportValidity() before any custom behavior
Nav toggle (mobile)
Hamburger button shows or hides the nav
aria-expanded + a CSS sibling selector, no JS-managed class
Scrollspy
Highlights the nav link for whichever section is in view
IntersectionObserver
Scroll reveal
Sections fade and rise into view, skipped entirely under reduced motion
IntersectionObserver + prefers-reduced-motion
Video embeds
Brew Guides videos load lazily and privacy-enhanced
youtube-nocookie.com iframes built from a data-video-id attribute
All of it is progressive enhancement: with JavaScript turned off, every page still reads and navigates, but the quiz, roast switching, card flips and videos need it.
Accessibility and Progressive Enhancement
• A skip-to-content link, hidden until it receives keyboard focus
• Every interactive control is a real <button>, <input>, or <select> — no div click handlers
• prefers-reduced-motion is respected for smooth scrolling, scroll reveal, and the card-flip transition
• Caramel and olive were deepened for WCAG AA text contrast (see Design System)
• Every image carries a meaningful alt; decorative SVG parts are marked aria-hidden
• The site reads and navigates with JavaScript disabled — the main content is visible and forms keep native validation, though there is no backend to receive them; the dynamic extras (card backs, roast switching, quiz results, videos) are unavailable
Credits
All six Brew Guides videos are from James Hoffmann's YouTube channel, credited directly on that page. Photography is landscape stock imagery per the site's original brief, aside from coffee-contact.jpg, used deliberately at its native portrait crop beside the Contact form.
