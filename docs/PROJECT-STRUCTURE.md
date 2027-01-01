# Project structure and naming

## Where code belongs

- `src/app/features/<feature>/` contains a feature's component, template, styles, and focused unit tests. Keep closely related files together.
- `src/app/models/` contains types shared between features, such as `Address` and the JSONPlaceholder response interfaces.
- `src/app/app.*` is the root component and learning dashboard. Put shared sample data here when it needs to be passed to multiple child examples.
- `src/app/app.config.ts` registers application-wide providers; `app.routes.ts` is the route table.
- `src/styles.scss` is for styles shared by the whole app. Prefer component styles for lesson-specific rules.
- `learning/typescript/` contains standalone language exercises. It stays outside `src/`, so these snippets are not bundled into the Angular application.

## File names

Use lowercase kebab-case for folders and feature names. Keep a component's files together and name them consistently:

```text
features/
  shopping-list/
    shopping-list.component.ts
    shopping-list.component.html
    shopping-list.component.scss
    shopping-list.component.spec.ts
```

Use PascalCase for exported component classes (`ShoppingListComponent`), camelCase for properties and methods, and a clear, `app-`-prefixed selector (`app-shopping-list`). Put shared interfaces in `models/` and use descriptive names such as `Address` and `Todo`.

## Adding a component

1. Create `src/app/features/<feature-name>/`.
2. Add the `.component.ts`, `.component.html`, `.component.scss`, and `.component.spec.ts` files.
3. Give the component an `app-<feature-name>` selector and list its template dependencies in the component's `imports`.
4. Import the standalone component into the parent component that uses it, then add its selector to that parent's template.
5. Add shared types to `src/app/models/` rather than redefining them in multiple components.
6. Run the focused test and `npm run build`.

For a scaffolded starting point, use Angular CLI:

```bash
npx ng generate component features/example
```

Review the generated paths and naming before wiring the component into the learning dashboard.
