# Robotics Club UCE - Autonomous Innovation

Official website of the Robotics Club, University College of Engineering.
A multi-page static site featuring cinematic video backgrounds,
glassmorphic UI, matrix rain overlays, and dynamic masonry galleries.

---

## Tech Stack

- HTML5 / Semantic Markup
- Tailwind CSS (CDN) + Custom Vanilla CSS
- Vanilla JavaScript / GSAP Animations
- Google Fonts (Instrument Serif, Barlow)
- FontAwesome Icons

---

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero section, about us, masonry gallery, membership card |
| About | `about.html` | Mission statement, history, structural vision |
| Team | `team.html` | Core organizers and leads (ID card layout) |
| Events | `events.html` | Workshops, competitions, past event modals with slideshows |
| Certificates | `certificates.html` | Interactive credential verification lookup |
| Suggestions | `suggestions.html` | Student suggestion form (Google Sheets integration) |

---

## Design System

**Theme:** Cinematic dark mode with neon accents

| Token | Value | Usage |
|-------|-------|-------|
| Brand Pink | `#ff4b8b` | Primary accent, hover highlights |
| Brand Orange | `#ff6b35` | Secondary accent, matrix rain |
| Brand Cyan | `#00f5ff` | Cybernetic glows, certificate UI |
| Dark Background | `#09090b` | Base background |

**Key Visual Features:**

- Crossfading background video loop
  (mobile-optimized: single video only)
- Matrix rain canvas overlay
- Glassmorphic navbar and content panels
- Dynamic Island navbar morph animation
- Typewriter text reveal with cursor blink
- Blur-in text animation (hero section)
- Animated count-up statistics
- Masonry image gallery with hover overlays
- Neumorphic 3D action buttons
- Bubble pop micro-animations

---

## File Structure

```
robuce/
|-- index.html
|-- about.html
|-- team.html
|-- events.html
|-- certificates.html
|-- suggestions.html
|-- css/
|   +-- style.css
|-- js/
|   |-- main.js
|   |-- video-crossfade.js
|   |-- masonry.js
|   |-- masonry-items.js
|   |-- blurtext.js
|   |-- countup.js
|   +-- (no other JS files)
+-- assets/
    +-- images/
        +-- logo.png
```

### JavaScript Modules

| Module | Purpose |
|--------|---------|
| `main.js` | Toast system, mobile nav drawer, page highlight, certificate lookup, suggestion form, matrix rain, Dynamic Island navbar, typewriter text, bubble pop animations |
| `video-crossfade.js` | Cinematic background video with fade transitions and mobile optimization |
| `masonry.js` | Responsive masonry grid layout engine |
| `masonry-items.js` | Gallery item data (titles, categories, image URLs) |
| `blurtext.js` | Word-by-word blur-in text reveal animation |
| `countup.js` | Animated number count-up for statistics |

---

## Setup and Running Locally

1. **Clone the repository:**
   ```
   git clone https://github.com/Bit-wisely/robuce.git
   cd robuce
   ```

2. **Open index.html:**
   No build step or dependencies required.
   Open `index.html` directly or use any local server:
   - VS Code Live Server extension
   - `python -m http.server`

---

## Future Roadmap

- Connect certificate verification to
  a backend database API
- Implement dynamic event registration
  portals with payment integration
- Add portfolio galleries for individual
  member projects
- Replace placeholder masonry images
  with actual club photography

---

Created by the Robotics Club UCE team.
