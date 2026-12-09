# SkyCresta Technologies — Multi-page Website (v2)

A six-page responsive corporate website built from the supplied SkyCresta Technologies content brief.

## Pages
1. `index.html` — Home
2. `about.html` — About, guiding principles and delivery approach
3. `services.html` — Three primary services, technical staffing overview and engagement models
4. `additional-services.html` — Technical Staffing & Resource Augmentation models and advantages
5. `industries.html` — Industry application areas
6. `contact.html` — Project enquiry form

## Design direction
- Unified SkyCresta corporate palette: deep navy (`#061629` / `#09233f`), SkyCresta blue accents (`#1685c7` / `#5ec0f5`), restrained amber highlights (`#f2a43a`), and crisp off-white surfaces (`#f6f8f7`).
- Editorial typography (`Manrope` & `DM Sans`), layered hero photography, image-led service cards, split layouts, numbered section markers, scroll-reveal motion, and accessible hover/focus states.
- Responsive navigation and layouts across desktop, tablet, and mobile viewports.
- Stock photographs load from Unsplash image CDN; internet access is required to display them.

## Run locally
Open `index.html` in a modern browser. No build tools or package installation are required. For a local server, run:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Before client presentation / production
1. Replace `YOUR-ENQUIRY-EMAIL@example.com` in `script.js` with the approved enquiry email, or connect a form backend (Formspree, Netlify Forms, custom API, etc.).
2. Replace the temporary CSS/SVG brand mark with the official SkyCresta Technologies logo.
3. Confirm phone number, office address, social links and legal/footer details (Privacy Policy / Terms).
4. Confirm image licensing and replace stock photos with licensed/approved company imagery before public launch.
5. Add only verified project case studies, testimonials, certifications and client logos.
6. Test the enquiry flow and responsive behaviour on real devices and deploy with HTTPS.
