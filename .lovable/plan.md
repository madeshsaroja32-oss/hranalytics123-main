# SimpleYard HR Analytics Dashboard

## Goal
Build a usable, single-page HR analytics dashboard focused on employee attrition, using the name and analysis brief provided in the upload.

## Build
- Replace the template page with an interactive dashboard showing workforce KPIs, department and attrition filters, six employee-attrition charts, auto-generated findings, and a paginated employee table.
- Include embedded sample records, CSV upload, and a reset-to-sample action; clearly label sample data so it is not mistaken for company records.
- Match the dashboard to a restrained, data-focused visual system and keep the layout usable on small screens.
- Prepare a concise project-summary document that explains the objective, sample fields, analysis, key limitations, and how to use the dashboard.

## Validation
- Add a focused test for the dashboard's attrition and project-bucket calculations.
- Run the relevant tests and verify the dashboard renders and its filters/CSV workflow behave as expected.

## Technical details
- Keep the app at `/` using the existing TanStack Start and React setup; use installed charting and UI packages.
- Keep chart calculations in a small testable module and use the existing semantic design tokens.
- Set route-specific title, description, Open Graph, and Twitter metadata.
