# Vahid Mansuri’s portfolio

Live website: [vahid454.web.app](https://vahid454.web.app/).

The static site is in `public/`. Edit `index.html` for the profile, employer entries and initially visible Invora card. Edit the `projects` array in `public/studio.*.js` for each gallery description, image and repository URL. The stylesheet is `public/style.*.css`. When editing a hashed asset, rename it with a new suffix and update its reference in `index.html` so returning visitors see the update.

Replace `public/Vahid-Mansuri-Resume.pdf` to update the resume download. To preview from the repository root, run `python3 -m http.server 8000 --directory public` and open `http://localhost:8000`.

With the Firebase CLI signed in to the hosting account, run `firebase deploy --only hosting --project smartplaza-12656 --config firebase.json` from this directory. The configuration targets the portfolio site `vahid454`.
