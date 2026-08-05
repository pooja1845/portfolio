# TODO — Reliable Resume Download

- [x] 1. Add `download-resume` class + `data-name` attribute to both download links in index.html (navbar "Download CV" + hero "Download Resume")
- [x] 2. Add JS click handler in script.js to fetch the PDF as a Blob and trigger a download with a clear filename, with a graceful fallback
- [x] 3. Test both download buttons in the browser
- [x] 4. Fix "failed to load pdf" error — replaced corrupted `Pooja_Resume.pdf` with a valid, standards-compliant upload (renamed `Pooja Resume.pdf` → `Pooja_Resume.pdf` so existing HTML/JS references resolve)
