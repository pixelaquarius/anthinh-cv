# Lý An Thịnh — interactive CV
Static, single-page GitHub Pages-ready source. No server, npm install, trackers, account access, or private data required.

- Edit `data.js` for profile, role history, scoped metrics, case study wording, skill descriptions and approved public contact details. The email and LinkedIn defaults are deliberately blank; their controls appear once populated.
- Replace the hero SVG in `index.html` with a portrait only once a public asset is approved. The project illustrations are original inline SVGs and can each be replaced in `site.js`.
- To preview locally: `python3 -m http.server 8000` in this folder. The baseline content, skill filtering, detail drawer and print layout run if optional motion/fonts fail to load.
- To publish on GitHub Pages: upload these files at the selected publishing root, including `.nojekyll`. Set up a custom domain separately in the intended GitHub/Cloudflare accounts once verified. This draft deliberately has no `CNAME`, analytics or form destinations.
- Press **Classic CV** for a compact version; **In / Lưu CV (PDF)** opens print/save. The print stylesheet also uses Classic CV when printing directly from the interactive view.
- Animation uses pinned GSAP 3.13, ScrollTrigger and Lenis 1.3.11. It respects reduced motion and avoids heavy horizontal pin and custom pointer below 768px. No conversion metrics are featured unless independently verified.

