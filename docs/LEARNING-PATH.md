# Angular learning path

The app is intentionally a set of focused examples rather than a large production application. Start it with `npm start` and keep the home page open while following these lessons.

## 1. Components and inputs

Start with the root component in `src/app/app.ts` and its template in `src/app/app.html`. The root owns the sample arrays and passes them to child components:

- `features/shopping-list/` renders a list of strings.
- `features/address-list/` renders addresses and composes the smaller `features/address/` component.
- `models/address.ts` describes the shared shape of an address.

`@Component` connects a class to its selector, template, styles, and template dependencies. These examples are standalone components: a component lists the directives, pipes, and components it uses in its `imports`. `@Input` marks values that a parent can supply through a property binding such as `[items]="shoppingItems"`.

**Try it:** add a third address in `app.ts`, then add a field to the `Address` interface and show it in the address component's template.

## 2. Binding and forms

The name input demonstrates two-way binding with `[(ngModel)]`, enabled by `FormsModule`. The temperature converter in `features/temperature-converter/` keeps its Fahrenheit and Celsius values on the component and calls a method when the input changes.

Angular template binding forms to recognize:

- `{{ value }}` displays a value.
- `[value]="value"` binds a property from the component to an element.
- `(input)="handler($event)"` listens for an event.
- `[(ngModel)]="value"` synchronizes a form control and a component field.

**Try it:** add a Celsius-to-Fahrenheit conversion method and a second input. Keep the UI updated when either value changes.

## 3. Signals and computed values

In `app.ts`, `count` and `lastName` are signals. Read a signal by calling it, update it with `.set()`, and derive values with `computed()`. `isEven` is recalculated from `count`, and a template conditional expression displays the result.

The `updateLastName` handler also demonstrates narrowing an event target to an `HTMLInputElement` before reading its value.

**Try it:** add a `computed` signal that displays the square of the count.

## 4. Template control flow and pipes

The dashboard uses Angular's built-in `@for` syntax to render todos and comments. `track todo.id` gives each rendered row a stable identity. The `slice` and `uppercase` pipes limit and format the displayed data.

The shopping list and address list use `*ngFor` to show the older structural-directive style. Compare it with `@for`; both are useful to recognize in Angular code.

**Try it:** show whether each todo is complete, and use `@empty` to give the user a helpful message when a list has no results.

## 5. HTTP requests and lifecycle

`provideHttpClient()` in `src/app/app.config.ts` makes `HttpClient` available through dependency injection. The root component and `features/photo-list/` request JSONPlaceholder data in `ngOnInit`, then update typed signals with the results. Failed requests show a visible message. The interfaces in `models/json-placeholder.ts` document the fields this UI reads.

The `get<T>()` type helps TypeScript and the template understand the expected response shape; it does not validate data received at runtime. These public demo endpoints require a network connection.

**Try it:** add a loading indicator or an error message for a failed request. Then add a focused unit test using the existing `HttpClientTesting` setup.

## 6. Tests and build

Each feature folder has a `.component.spec.ts` file. Tests configure the standalone component in `TestBed` and check that it can be created. Run them once with:

```bash
npm test -- --no-watch
```

Build the application, including its server-rendering configuration, with:

```bash
npm run build
```

After changing a lesson, run its tests and the build. See the [Angular testing guide](https://angular.dev/guide/testing) for more ways to test behavior.

## Continue exploring

When you are comfortable with these examples, explore Angular's [routing](https://angular.dev/guide/routing), [reactive forms](https://angular.dev/guide/forms/reactive-forms), and [dependency injection](https://angular.dev/guide/di) guides.
