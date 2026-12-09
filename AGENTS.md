# Architecture rules
- Keep the Xcaret product catalog and WhatsApp message builder in a dedicated frontend configuration module so future pricing or integrations do not require rewriting the page.
- Xcaret uses WhatsApp-only quotation in phase one because the existing lead endpoint hardcodes another campaign; do not repurpose it without an explicitly scoped integration change.
- Route metadata uses the existing usePageMeta hook, with optional canonical restoration to preserve other pages' metadata.
