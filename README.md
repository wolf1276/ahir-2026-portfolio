<div align="center">
<img alt="Portfolio" src="/me.png" width="90%">
</div>

# Ahir Sarkar Portfolio

**Live site:** [Ahir Sarkar’s portfolio](https://www.ahirrr.in/)

Built with next.js, [shadcn/ui](https://ui.shadcn.com/), and [magic ui](https://magicui.design/), deployed on Vercel.

# Features

- Setup only takes a few minutes by editing the [single config file](./src/data/resume.tsx)
- Built using Next.js 14, React, Typescript, Shadcn/UI, TailwindCSS, Framer Motion, Magic UI
- Includes a blog
- Responsive for different devices
- Optimized for Next.js and Vercel

# Getting Started Locally

1. Clone this repository to your local machine:

   ```bash
   git clone https://github.com/wolf1276/ahir-2026-portfolio
   ```

2. Move to the cloned directory

   ```bash
   cd portfolio
   ```

3. Install dependencies:

   ```bash
   pnpm install
   ```

4. Start the local Server:

   ```bash
   pnpm dev
   ```

5. Open the [Config file](./src/data/resume.tsx) and make changes

## Updating the résumé preview

When replacing `public/resume.pdf`, regenerate the mobile-friendly preview from the same PDF (Poppler and ImageMagick):

```sh
pdftoppm -png -singlefile -scale-to-x 1240 -scale-to-y 1754 public/resume.pdf /tmp/ahir-resume-preview
convert /tmp/ahir-resume-preview.png -quality 88 public/resume-preview.webp
```

Commit the PDF and preview together. The download link always serves the original PDF.

# License

Licensed under the [MIT license](./LICENSE).
