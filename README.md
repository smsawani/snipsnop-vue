# SnipSnop Vue

A podcast search and player application converted from React to Vue 3.

## Vue 3 Conversion Details

This project has been converted from React to Vue 3 with the following changes:

### Framework Migration
- React 18.2.0 → Vue 3.4.0
- React DOM → Vue's built-in rendering
- React Router DOM v6 → Vue Router v4
- React Scripts → Vite build tool

### Component Conversion
- Converted all functional React components to Vue 3 Composition API
- Replaced React hooks with Vue composition functions:
  - `useState` → `ref` and `reactive`
  - `useEffect` → `onMounted`, `onUnmounted`
  - `useParams` → `useRoute`
  - `useLocation` → `useRoute` and history.state

### Template Syntax
- JSX → Vue template syntax
- React event handlers (`onClick`, `onChange`) → Vue event handlers (`@click`, `@input`)
- Conditional rendering: `{condition && <element>}` → `v-if="condition"`
- List rendering: `array.map()` → `v-for`
- Props binding: `prop={value}` → `:prop="value"`

### State Management
- React state management → Vue 3 Composition API with `ref` and `reactive`
- Component state and methods organized in `setup()` function
- Maintained the same localStorage-based data persistence

### Routing
- Updated from React Router v6 to Vue Router v4
- Route definitions moved to main.js
- Navigation using `<router-link>` instead of `<Link>`
- Route parameters accessed via `useRoute().params`

### Build System
- Replaced Create React App with Vite
- Updated package.json scripts for Vite workflow
- Created vite.config.js for build configuration

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Install Vue version dependencies
npm install -f package-vue.json

# Or copy the Vue package.json
cp package-vue.json package.json
npm install
```

### Development

```bash
# Start development server (Vite)
npm run dev
```

The application will be available at `http://localhost:3000`

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src-vue/
├── main.js              # Vue app entry point with router
├── App.vue              # Root Vue component
├── style.css            # Global styles (copied from React version)
└── components/
    ├── PodcastSearch.vue    # Search podcasts (converted from React)
    ├── Podcast.vue          # Podcast card component
    ├── EpisodeSelect.vue    # Episode list (converted from React)
    ├── Episode.vue          # Episode item component
    ├── SnipDefine.vue       # Define snip times (converted from React)
    └── SnipList.vue         # Display saved snips (converted from React)
```

## Key Differences from React Version

1. **Template Syntax**: Uses Vue's declarative template syntax instead of JSX
2. **Composition API**: Uses Vue 3's Composition API for reactive state management
3. **Event Handling**: Vue's `@event` syntax instead of React's `onEvent` props
4. **Conditional Rendering**: `v-if`/`v-show` directives instead of JavaScript conditionals
5. **List Rendering**: `v-for` directive instead of `array.map()`
6. **Build Tool**: Vite instead of Create React App for faster development

## Features

All features from the original React version have been preserved:

- Search iTunes podcast database
- Browse podcast episodes
- Define time-based snips for episodes
- Play snip segments with progress tracking
- Save and manage snips in localStorage
- Responsive design with modern UI

## Technical Notes

- Uses Vue 3 Composition API for modern, TypeScript-friendly development
- Maintains the same API integrations (iTunes Search API)
- Preserves all CSS styling from the original React version
- Compatible with the same browser requirements as the React version