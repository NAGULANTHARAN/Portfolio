# Resume / CV Asset Directory

Place your actual CV file inside this folder (recommended format: PDF, e.g., `Nagulantharan-G-CV.pdf`).

Supported formats:
- PDF (`application/pdf`)
- PNG (`image/png`)
- JPG / JPEG (`image/jpeg`)
- WebP (`image/webp`)

After adding your file, update `src/config/assetsConfig.ts`:

```ts
export const resumeConfig = {
  enabled: true,
  fileUrl: "/resume/Nagulantharan-G-CV.pdf",
  fileName: "Nagulantharan-G-CV.pdf",
  fileType: "application/pdf",
};
```

No changes to the navbar or hero components are required.
