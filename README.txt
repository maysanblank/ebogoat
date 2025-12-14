
JCI Website Prototype - Files
-----------------------------
This package contains a 5-page responsive website (HTML/CSS/JS) for the fictional company JCI.
- index.html (Home)
- products.html (Products list)
- forum.html (Community forum)
- store.html (Store / where to buy)
- contact.html (Contact form with validations)

Notes:
- External CSS is in css/style.css (no inline/internal CSS).
- JavaScript is in js/main.js and small inline pages for dynamic demo behavior only.
- Contact form validations are implemented in contact.html using JavaScript without regular expressions.
- Media queries applied for max-width: 768px and 600px.
- No backend included. Form submissions are saved to localStorage for demonstration.
- To run locally, open index.html in a browser.

Prototype & Figma:
- A Figma prototype should be created separately; this repository includes a written prototype summary and a placeholder link you can replace with the real Figma file once created:
- Figma placeholder: https://www.figma.com/file/REPLACE_WITH_YOUR_FILE/JCI-Prototype

Notes about this implementation:
- Drone asset: images/drone.svg is used across pages as the product/photo placeholder to meet the "photo everywhere" requirement.
- Accessibility: semantic HTML, alt attributes, and keyboard-friendly controls are included where relevant.

References and inspiration:
- Nielsen Norman Group — Usability Heuristics (general HCI principles)
- MDN Web Docs — Responsive design and accessibility guidelines
- Practical examples of modern product pages and app-store badges

To customize:
- Replace `images/drone.svg` with real product photos and update `css/style.css` for image cropping as needed.

References used for UI inspiration:
- Principles of HCI and responsive design (general knowledge).
- No external assets were fetched; all visuals are inlined SVG or CSS-based.

Enjoy — you can customize design, fonts, and real images later.
