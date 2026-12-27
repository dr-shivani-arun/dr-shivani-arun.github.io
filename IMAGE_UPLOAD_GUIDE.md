# Images

| Image | File |
|---|---|
| Portrait on the About page | `public/portrait.webp` (square, at least 800 × 800) |
| Portrait on the home page | `public/portrait-hero.webp` (same photo with the background brightened to pure white, so it blends into the grey hero) |
| Portrait for search engines | `public/portrait.jpg` |
| Link preview for LinkedIn, WhatsApp and X | `public/og.png` (1200 × 630) |

To replace one, open `public/` on GitHub, choose **Add file → Upload files**, and upload a file with exactly the same name. The site rebuilds in a few minutes.

**A picture for one research project:** upload it to `public/assets/research/`, then add a line such as `cover: "/assets/research/my-project.jpg"` to that project's file in `src/content/research/`. Projects without a cover are shown as text only.
