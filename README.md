# Alex Budnick — Film & Image

A responsive, cinematic portfolio starter built with plain HTML, CSS and JavaScript. No build tools or framework are required.

## Personalize before publishing

1. Open `script.js` and replace:
   - `email` with Alex's public contact email.
   - `youtubeChannel` with his actual YouTube channel URL.
   - `featuredVideoId` with the ID from his short film URL (the part after `v=`). This enables a muted looping preview on the page.
2. Update the sample project titles, years, bio and location in `index.html`.
3. Replace the gradient image placeholders in `styles.css` with stills from Alex's own work. Replace the about placeholder with a portrait or behind-the-scenes photo.
4. Add each project’s real destination URL to its project card in `index.html`.

The contact button uses `mailto:`. That opens the visitor's default email handler, which can be Outlook or Gmail depending on their device/browser settings. A normal website cannot force a visitor's preferred mail app.

## Publish it

Create a GitHub repository for version history and sharing. Deploy the folder as a static site using GitHub Pages or Cloudflare Pages; either can serve these files without a server. For a custom domain, connect it in the hosting provider and update its DNS records. A typical GitHub-to-Cloudflare workflow is: push to GitHub, connect the repository in Cloudflare Pages, select the branch, leave build command blank, and set the output directory to the project root (`/`). Future pushes can deploy automatically.

## Files

- `index.html` — page structure and portfolio content
- `styles.css` — responsive layout, typography, colors and motion
- `script.js` — contact/channel settings and looping YouTube preview
