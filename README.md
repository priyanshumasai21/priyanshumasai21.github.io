# priyanshumasai21.github.io

**Home: WarSor**, a 3D Indian mythological action RPG you can play in the browser. Created by Priyanshu Bhatia.

- `index.html`, `css/site.css`, `js/site.js`: the landing page and game launcher (the play stage with fullscreen, landscape lock, mute and graphics mode, plus chapter select, controls, settings and the progress dashboard).
- `game/warsor.html`: the playable WebGL build (self-contained, no external requests). `warsor.html` at the root redirects to `/#play`.
- `manifest.json` and `sw.js`: install to the home screen as a fullscreen app, with cached assets for fast repeat loads.
- `media/`: art, portraits, screenshots, icons. `fonts/`: Cinzel, Cinzel Decorative and Poppins, self-hosted.
- `portfolio/`: Priyanshu Bhatia's portfolio (formerly the home page). To update it, edit the CONFIG block near the bottom of `portfolio/index.html`.

No build step. GitHub Pages serves `main` as-is. When you change the game or the site code, bump `V` in `sw.js`.
