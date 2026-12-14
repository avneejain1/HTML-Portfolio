# Avnee Jain | Portfolio
Personal portfolio belonging to Avnee Jain, an Information Science senior attending Michigan State University
## Sections
- **Home:** overview, key facts, and links to projects and contact
- **About:** background, experience (expandable cards), toolkit, and interests
- **Projects:** UX, data, AI, web, and design initiatives, including the 2024 March Madness bracket
- **Contact:** email, LinkedIn, GitHub, and an online contact form
## Created with
- Semantic HTML5 (`index.html`)
- Custom-written CSS (`styles.css`), without frameworks
- Colors, spacing, and typography align with the variables and styles in the Figma prototype
- Fonts: Bricolage Grotesque and Figtree (Google Fonts)
## JavaScript capabilities
- **Dark/light mode** (`theme.js`, my own code): the moon/sun control in the nav toggles themes. It begins in your system settings, saves your preference, and replaces the color tokens in `styles.css` with an inverse palette that continues meeting WCAG AA contrast.
- **Scrolling effects** ([ScrollReveal](https://scrollrevealjs.org) 4.0.9 via the unpkg CDN, set up in `reveal.js`): sections gradually fade and slide into view while scrolling. Animations are omitted for users who prefer less motion, and the page remains completely visible if the CDN fails to load.
- The two features remain compatible: project cards rise on hover using `top` rather than `transform`, ensuring ScrollReveal’s transforms never override the hover effect. 
- Verified using the W3C Markup and CSS validators.
## Use of AI
I employed Claude as a programming assistant while developing this website. It assisted me with writing and debugging HTML, CSS, and JavaScript, resolving Netlify deployment issues, and performing accessibility and W3C validation checks. It also helped compose some webpage text using my resume and the details I provided. I selected the content, design approach, colors, and projects. Every image belongs to me.

Anthropic. (2026). *Claude* [Large language model]. https://claude.ai