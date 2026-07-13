---
name: component
description: Generate a new minimal, working React component for this digital-recipe project, following the project's existing conventions (functional component, inline style objects, controlled props, Hebrew UI text). Use whenever the user asks to create/add/generate a new component, e.g. "/component RecipeStats", "create a component for sorting recipes", "add a new presentational component".
---

# Generate a component

Create a new React component for this project. Keep it minimal but fully working — no half-finished pieces, no unused props, no speculative extensibility.

## Steps

1. **Clarify the shape** (only if not obvious from the request): what data does it display, what actions does it trigger. Don't ask about styling — that's fixed by convention below.
2. **Place the file** at `src/components/<ComponentName>.jsx` (PascalCase filename matching the component name).
3. **Follow these exact conventions** (copied from [RecipeCard.jsx](../../../src/components/RecipeCard.jsx), [RecipeFilter.jsx](../../../src/components/RecipeFilter.jsx), [MyFavorites.jsx](../../../src/components/MyFavorites.jsx)):
   - `import React from 'react';` at the top (CRA/react-scripts setup, not the new JSX transform).
   - Plain function component: `export default function ComponentName({ propA, propB, onSomething }) { ... }`. No `React.FC`, no class components.
   - **Fully controlled**: no local `useState` for values the parent already owns. All data comes in as props; all mutations go out via `onX` callback props (e.g. `onToggleFavorite`, `onSearchChange`). Only use local `useState` for state that is truly internal to this component and never needed by `App.js`.
   - **No PropTypes, no TypeScript** — the project uses neither (see package.json — plain CRA, no prop-types dependency).
   - **Styling**: inline `style` objects only, defined as `const` above the component function, one const per element/role (e.g. `cardStyle`, `titleStyle`, `infoStyle`). No CSS files, no styled-components, no Tailwind. Reuse the existing color palette when it fits the visual context:
     - Purple/lavender family: `#5f3dc4`, `#4c2f8a`, `#4c3c86`, `#6b5fa1` (text), `#332f56` (input text)
     - Backgrounds: `#f5f0ff`, `#f8f0ff`/`#f7f7ff` gradients, `#fff`
     - Borders: `rgba(180, 156, 255, 0.35)`, `#d6cdff`
     - Shadows: soft, e.g. `0 12px 30px rgba(149, 129, 255, 0.12)`
     - Rounded corners: 12–22px border-radius
   - **Text is Hebrew**, matching the RTL app (see `lang="he"` in `public/index.html`). Don't add English UI copy.
   - Keep JSX shallow and readable; extract a `const` style object rather than inlining a large style literal in JSX.
4. **Wire it up only if asked** — if the user wants it used somewhere (e.g. rendered from `App.js`), import it and pass the relevant state/handlers down, following the same prop-drilling pattern already used for `RecipeCard`/`RecipeFilter`/`MyFavorites`. Don't introduce a state management library or context — `App.js` remains the single owner of state.
5. **Don't over-build**: no default exports of multiple components per file, no unused props, no config options nobody asked for, no comments explaining what the JSX obviously does.

## Quick template

```jsx
import React from 'react';

const containerStyle = {
  padding: 18,
  borderRadius: 18,
  background: '#f5f0ff',
  border: '1px solid rgba(149, 129, 255, 0.25)',
};

const titleStyle = {
  margin: '0 0 10px',
  color: '#4c2f8a',
};

export default function ComponentName({ /* props */ }) {
  return (
    <section style={containerStyle}>
      <h2 style={titleStyle}>כותרת</h2>
      {/* content */}
    </section>
  );
}
```

After generating, mention the file path and, if relevant, what prop wiring in `App.js` would be needed to use it (but only implement that wiring if the user asked for the component to be integrated, not just created).
