# Admin Dashboard Design

English | [简体中文](README.zh-CN.md)

A reusable Agent Skill and runnable starter for building compact, graphite-dark administrator dashboards. It provides a consistent information hierarchy, data cards, quota gauges, searchable lists, record details, forms, responsive navigation and accessible feedback without imposing a theme on the public application.

## Use the skill

Clone this repository or download its ZIP. Copy the inner `admin-dashboard-design/` folder into the skills directory supported by your Agent Skills-compatible coding assistant. The folder contains `SKILL.md`, references and reusable assets. Ask the assistant:

> Use the admin-dashboard-design skill to extend my administrator console. Preserve existing unrelated UI and backend permissions. Adapt the design tokens, list/detail flow, usage widgets and responsive behavior to my application, then verify with synthetic and error states.

This is a design/implementation skill, not a hosted API or an installer that automatically alters an application. Adapt the snippets rather than replacing unrelated pages.

## What's included

- Graphite palette with four surface levels, consistent borders, system typography, explicit state labels and motion guidance.
- Sticky 236px desktop sidebar with outline icons and a compact horizontal mobile navigation.
- Three primary KPI cards, two-column resource cards, 8px quota bars, 88px rings, percent/units/limits and unknown-data notices.
- Segmented filters, labelled search, record list with independent actions, detail view, scrollable semantic table, native dialog and toast.
- Responsive breakpoints at 960, 900, 640 and 480px; focus styling, reduced motion, accessible labels.
- Integration notes for loading/empty/error, actual metric contracts, request races, authorization, safe rendering and audit.

## Preview the template

Open `admin-dashboard-design/assets/index.html` in a local browser. Alternatively, from the repository folder run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/admin-dashboard-design/assets/`. No npm packages, remote fonts, network API or credentials are required. Try the Overview / Records navigation, filter/search, open a record, edit its status and cancel or save. The example uses synthetic values and changes are local and temporary. Refreshing the browser resets them. The displayed overview is a sample snapshot, not computed from the three demo list entries.

## Adaptation

1. Inspect your existing admin visual patterns and decide whether graphite styling applies. Scope tokens and styles to that workspace, not the entire existing public site.
2. Use the visual and component references to create reusable host-native components; map the example layout to your actual admin sections.
3. Replace synthetic records with authorized backend data, provide real time windows and units, and distinguish unavailable values from zero. Keep the actual overage while capping chart fill at 100%.
4. Implement real routing, permission checks, request handling, validation and audit trails. Never treat UI hiding or a local demo as authentication. Keep sensitive values out of logs and public examples.
5. Check the verification reference for viewport, keyboard, reduced-motion, loading/error, no-results and service integration tests.

## Files

- [Skill instructions](admin-dashboard-design/SKILL.md)
- [Visual system](admin-dashboard-design/references/visual-system.md)
- [Component patterns](admin-dashboard-design/references/component-patterns.md)
- [Verification checklist](admin-dashboard-design/references/verification.md)
- [Runnable HTML](admin-dashboard-design/assets/index.html), [CSS](admin-dashboard-design/assets/dashboard.css), [JavaScript](admin-dashboard-design/assets/dashboard.js)

## Limitations

The template is a vanilla HTML/CSS/JS example, not a production data service. It does not implement login, backend authorization, persistent storage, real metrics or analytics APIs. Its demo navigation switches local panels; production should use the host's routing and history. Accessibility and responsive behavior must be tested in the target application. All demo values are fictional.

## License

[MIT](LICENSE).
