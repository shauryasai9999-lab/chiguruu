CHIGURU FLORALS — VERSION 7

FILES
index.html — entire website, all sections on one page
style.css — colours, typography, layout and media queries
script.js — menu, filters, shortlist, bouquet builder and photo gallery
images/ — twelve original photographs and cropped card copies

OPEN / HOST
Extract the entire ZIP and open index.html. Keep all files and images together.
Upload the contents to a public GitHub repository (index.html must be in its root).
Settings > Pages > Deploy from a branch > main > / (root) > Save.
If updating V4, replace index.html, style.css, script.js and README.txt. The existing images are unchanged.

SYLLABUS
HTML section IDs and href="#collection" links: Modules 3 and 4.
Typography and colour: Modules 2.4, 2.5 and 4.5.
Sticky navbar: Module 4.15.
CSS Grid, Flexbox and media queries: Module 5.
Arrays, loops and functions: Module 6.
DOM selection, classList, text and attribute updates, click events: Module 7.
Hosting: Module 8.
Google Fonts: Cormorant Garamond and Instrument Sans are loaded via a stylesheet link, as permitted by the design requirements. Fallback fonts work offline. Basic dimensions, rounded corners and shadows follow the project's design requirements.
No frameworks, APIs requiring JavaScript, CSS variables, local storage, or external animation libraries.

BEFORE PUBLISHING
Verify the contact details, actual hours, official product names and prices with the owner. The displayed names are descriptive; prices are on request. A WhatsApp inquiry is not a confirmed order. The shortlist resets after refreshing the page. The bouquet builder displays example photographs only. Test WhatsApp delivery yourself.

WIREFRAME
Sticky navbar > Home hero > curated favourites > collection stories > catalogue with filters > custom bouquet builder > About > Gallery > Contact > footer.

V5 ANIMATION NOTES
The additional CSS effects were explicitly approved for V4: transition, transform, opacity, @keyframes, animation and scroll-behavior. overflow clips the zoomed photos; z-index keeps the sticky header above animated elements. The reduced-motion media query makes movement optional for visitors.
The scroll listener and classList are Module 7. getBoundingClientRect(), window.innerHeight and the window scroll target are small additional browser techniques needed to check visibility, not explicitly in the supplied list. Comparison operators test whether a card is inside the screen. No GSAP, ScrollTrigger, or animation frameworks.
Each element animates just once on entering the screen. The hero image floats once. The gallery and builder photos fade when selected. Content is not dependent on animations to be visible. The fonts need internet access; fallback fonts are available offline.

DESIGN REFERENCE
Seed Jewelry (https://seedjewelry.com/) inspired the editorial structure: hero, curated selection, collection stories and catalogue. The floral imagery and copy are specific to Chiguru Florals. The exact reference visual rendering was not available for inspection. No code or images were copied from Seed.

V6 FLOWER EFFECTS
The existing V5 design and products are unchanged. The welcome flower is built from six CSS-styled spans and a centre. JavaScript uses two setTimeout calls to fade and hide the welcome in 1.35 seconds. It is decorative rather than a real loading-progress indicator. The petals now loop continuously across the whole viewport after the welcome animation. Eight staggered CSS animations take 12–18 seconds each, with negative delays so they appear immediately. The decorative layer never blocks clicks. A Pause petals button in the top strip lets visitors hide the effect and resume it later. Saving a bouquet produces a short flower effect; changing the builder choice blooms a small flower again using alternating classes. Navigation underline and staggered card effects use CSS. Reduced-motion users do not see the decorative effects, and all content remains visible without JavaScript.
New CSS details beyond the literal syllabus: animation-delay, transform-origin, pointer-events and CSS ::after generated content; aria-hidden is an accessibility attribute. The main animation properties were approved earlier. No libraries or new dependencies are used. The JavaScript adds only DOM class changes and timers (Module 7). If updating a V4 or V5 deployment, replace index.html, style.css, script.js and README.txt. Images are unchanged.

V7 FLOWER CURSOR
Two 32px PNG cursor icons in images/ are used with the CSS cursor property. A soft pink flower appears on mouse-equipped devices and a deeper pink flower appears on links and buttons. The hotspot is at the flower centre; text fields keep the normal text cursor. Touchscreens use their usual behaviour. No new JavaScript. The cursor property, hotspot coordinates and hover/pointer media features are small additions beyond the original syllabus, requested for this effect. To update a V6 Continuous deployment, upload style.css and the two new PNGs inside images/; the README is optional. For older versions upload all files.
