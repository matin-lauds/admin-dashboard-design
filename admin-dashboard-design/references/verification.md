# Verification

1. Run the static template locally: open assets/index.html or serve the repository locally. No real network requests should occur.
2. At 1440, 1024, 900, 640 and 375 CSS px, confirm no horizontal overflow except the table/nav containers, cards wrap, no text or action clipped, dialogs fit viewport.
3. Navigate all sections with keyboard, check focus ring, filter/search, detail and Back, dialog Cancel/Escape/Save, toast announcement, keyboard access to overflowed table. Enable reduced motion.
4. Exercise empty list (search impossible text), no-results recovery, long name, unknown usage, overage and unavailable service. Check all labels/units and exact threshold behavior.
5. Test realistic authorized integration separately: loading, error/retry, out-of-order responses, refresh, pagination, permissions, session expiry and failed mutations. Verify the backend enforces authorization, not merely disabled controls.
6. Use automated accessibility and contrast checks in the target application plus manual screen-reader review. Do not claim compliance just from this template.
7. Record actual tests and screenshots, any limitations, and files changed; do not modify unrelated consumer UI.
