---
name: admin-dashboard-design
description: Design or extend a compact graphite-dark administrative dashboard, including sidebar navigation, KPI cards, usage rings and bars, searchable record lists, details, tables, forms, dialogs, and responsive accessible states. Use for admin consoles and operator workspaces, not consumer pages.
---

# Admin dashboard design

1. Inspect the host application's admin navigation, tokens, spacing, typography, components, motion and data contracts. Preserve existing unrelated interfaces. Keep administrator styling isolated from consumer pages.
2. Organize around an overview, operational sections, record list, and focused detail. Keep the active navigation visible. Group related sections without burying frequent tasks.
3. Read [visual system](references/visual-system.md), then adapt [component patterns](references/component-patterns.md). Use the local [demo](assets/index.html), [stylesheet](assets/dashboard.css) and [interaction script](assets/dashboard.js) as a dependency-free starting point; replace synthetic data with authorized application interfaces only.
4. Use modest graphite elevation, clear type hierarchy, line icons and quiet separators. Align repeated statuses/actions, use concise explicit labels and display units, timestamps and missing data accurately. Do not invent data or use chart color as the only signal.
5. Wire real navigation, state, filters, loading/error/empty, and accessible modal actions. Keep server-side authorization, validation, secrets and auditing independent of the UI. A hidden button is not authorization.
6. Run the [verification checklist](references/verification.md) and test desktop, mobile, keyboard, long text, unavailable metrics, failed requests and reduced motion before delivery. Report what actually ran.

Do not alter the public site's theme or add new dependencies without a reason. The example is static synthetic data, not a deployed backend or authentication implementation.
