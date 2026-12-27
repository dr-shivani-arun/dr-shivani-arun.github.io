# Dr. Shivani Arun

Personal research website, built with [Astro](https://astro.build) and plain CSS. Live at https://dr-shivani-arun.github.io/

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Updating content

| To change | Edit |
|---|---|
| Research projects and publications | `src/content/research/*.md` (one file each) |
| Health education modules | `src/content/healthEducation/*.md` (one file each) |
| Roles, education, awards, certifications, skills | `src/data/profile.ts` |
| CV page and PDF | Built from the same files. After changes, open `/cv`, print to PDF and save it as `public/shivani-arun-cv.pdf` |
| Images | See [IMAGE_UPLOAD_GUIDE.md](IMAGE_UPLOAD_GUIDE.md) |
| Colours, type and layout | `src/styles/global.css` |

Add `url` or `pdf` to a research file and a link to the publication appears. Add `url` to a module and an "Open the module" link appears.

Pushing to `main` deploys through `.github/workflows/deploy.yml`.

## Credits

Typefaces: Sentient and Switzer from [Fontshare](https://www.fontshare.com). District boundaries: Pathways Data via [geoBoundaries](https://www.geoboundaries.org/), ODbL.
