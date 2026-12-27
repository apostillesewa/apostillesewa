# Family reunification forms

1. Put the official PDF in `public/downloads/family-reunification/{country}/`, named `{country}-{form}.pdf`
   (lowercase, hyphens).
2. Open it and check the issuer and edition.
3. Editable copy: add a builder function to `build_docx.py` (copy `checklist()` or `form_g()`), then run
   `pip install python-docx pypdf && python scripts/forms/build_docx.py`.
   Do not rely on automatic PDF-to-Word converters; on the Malta forms they clipped and overlapped text.
4. Open the `.docx` in Word and compare it with the PDF field by field.
5. Add or update the record in `src/data/reunificationForms.ts` (edition, `updated`, `sizeKB`).

Replacing an edition: overwrite the PDF, update the builder's wording, rebuild, and update the record.
Scanned PDFs have no text layer: OCR or retype them, then proofread.
