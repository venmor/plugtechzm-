# Accessibility Report

## Implemented

- Semantic page regions, headings, navigation, forms, sections, tables, dialogs, and footer.
- Skip link for keyboard users.
- Labels for search, filters, sort, layby controls, and icon buttons.
- Visible focusable controls through native browser focus styles.
- Reduced motion handling with `prefers-reduced-motion`.
- Responsive layouts for mobile, tablet, and desktop.

## Required before production

- Run automated WCAG checks with axe or Lighthouse.
- Run manual keyboard testing across the full purchase inquiry flow.
- Confirm final product imagery has meaningful alternative text.
- Confirm final color tokens meet WCAG contrast in both themes.
- Add end-to-end tests for dialog focus trapping and escape behavior.
