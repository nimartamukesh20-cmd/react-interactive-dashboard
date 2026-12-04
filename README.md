# CW-06 React Produce Filter

## Overview

A small React class-component assignment that demonstrates a counter, a searchable produce list, and a category dropdown. It uses the requested React 16 and React Bootstrap legacy versions.

## Features

- Counter starts at five and increments with `setState`.
- Search matches produce names without regard to case or surrounding spaces.
- Category filter shows all items, fruit, or vegetables.
- A friendly message appears when no items match.
- Sage-green and cream styling includes responsive spacing, labeled controls, and visible keyboard focus.

## Component structure

- `src/App.js` provides the produce data and renders the page components.
- `src/HelloWorld.jsx` displays the greeting.
- `src/Counter.jsx` manages the counter state.
- `src/FilteredList.jsx` manages search and category filtering.
- `src/List.jsx` displays the matching produce names.
- `src/App.css` contains the page theme and responsive styles.
- `src/App.test.js` tests the assignment behavior.

## Install and run

Install Node.js and npm, then from this folder run:

```sh
npm install
npm start
```

The development server opens the app in a browser. Stop it with Ctrl+C.

## Testing

Run the assignment tests with:

```sh
npm test -- --watchAll=false
```

Create a production build with:

```sh
npm run build
```

## GitHub Pages

The configured repository is `nimartamukesh20-cmd/react-interactive-dashboard`. The page URL has not been verified because the public repository has not yet been created and deployed. After creating and pushing the public repository, run `npm run deploy` and update this section with the confirmed URL.
