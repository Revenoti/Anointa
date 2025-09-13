# Frontend Guideline Document for Anointa.com

This document outlines the frontend setup for Anointa.com, a gospel music streaming service. It covers architecture, design principles, styling, components, state management, routing, performance, testing, and a summary—all in everyday language to ensure clarity.

## 1. Frontend Architecture

### Framework and Libraries
- **Next.js**: We use Next.js for its built-in routing, server-side rendering (SSR), and static site generation (SSG). This helps with SEO for the landing page and speeds up first-page loads.
- **React**: Under the hood, pages and UI components are standard React functional components with hooks.
- **Supabase JS SDK**: Handles authentication, storage, and database calls directly from the client.
- **Tailwind CSS**: Provides a utility-first CSS framework for rapid styling.
- **Lovable.dev**: An AI assistant to jump-start component code and boilerplate.
- **Replit**: An optional online IDE for quick prototyping (developers may also use VS Code locally).

### Scalability, Maintainability, Performance
- **File-based routing** in Next.js scales naturally as routes/components grow.
- **Code splitting** and **dynamic imports** ensure pages only load what they need.
- Shared components live in a central `components/` folder, reducing duplication.
- **API calls** via Supabase SDK and React Query (or SWR) cache data, minimizing network requests.

## 2. Design Principles

### Usability
- Simple controls: big play/pause buttons, clear subscription calls-to-action, and intuitive playlists.
- Progressive disclosure: preview first 20 seconds without login, prompt sign-in for full access.

### Accessibility
- All interactive elements use semantic HTML (buttons, links, forms).
- Keyboard-navigable and ARIA labels for player controls.
- High contrast between text and background in accordance with WCAG.

### Responsiveness
- Mobile-first breakpoints (sm, md, lg, xl) in Tailwind.
- Flexible layouts: the player stays sticky at the bottom on mobile, sidebars on desktop.

## 3. Styling and Theming

### Styling Approach
- Tailwind CSS brings in utility classes directly in JSX.
- Occasional styled-components for deeply custom, dynamic styling (e.g., animated equalizer bars).

### Theming
- A single `tailwind.config.js` holds the color palette and font stacks.
- Dark/light mode toggle is planned for future updates; theme variables align with CSS custom properties.

### Visual Style
- **Look & Feel**: Modern flat design with clean lines, subtle shadows for depth—no heavy glassmorphism.

### Color Palette
- **Gold**: #D4AF37  
- **Deep Blue**: #0B1F3A  
- **White**: #FFFFFF  
- **Accent Light Blue**: #3C8DAD  
- **Gray (text)**: #4A4A4A

### Typography
- **Headings**: ‘Playfair Display’ or another elegant serif/script for a gospel aesthetic.
- **Body**: ‘Proxima Nova’ or a similar modern sans-serif for readability.

## 4. Component Structure

- **/pages/**: Next.js file-based routes (e.g., `index.js`, `dashboard.js`).
- **/components/**: Reusable UI bits (buttons, cards, player controls, modals).
- **/layouts/**: Shared wrappers (MainLayout, AdminLayout) for consistent header/footer.
- **/hooks/**: Custom React hooks (useAuth, usePlayer, useSubscription).
- **/utils/**: Helpers for formatting dates, currency, and analytics events.

Why component-based? Each piece lives in its own folder with `.jsx`, `.test.js`, and `.module.css` (if needed). This isolation makes it easier to update a button style or add a new feature without touching unrelated code.

## 5. State Management

### Authentication & User State
- **Supabase Auth** with a React Context (`AuthContext`) holds the user object and JWT.
- Context provider sits at the root (`_app.js`), so any page or component can read auth status.

### Data Fetching & Caching
- **React Query** (or SWR) to fetch tracks, playlists, and user subscriptions. It handles caching, background refresh, and error states automatically.

### Player State
- A custom `usePlayer` hook manages current track, play/pause, volume, and playback position.
- Shared via a React Context so the player stays in sync across pages.

## 6. Routing and Navigation

- **Next.js Router** handles client-side transitions with `next/link` and `next/router`.
- **Public routes**: Landing page (`/`), preview pages, sign-up/in.
- **Protected routes**: User dashboard (`/dashboard`), playlists (`/playlists`), account settings—wrapped in an `AuthGuard` component that redirects to login if unauthenticated.
- **Admin area**: `/admin/*`, guarded by role-based checks (only admin JWTs allowed).

## 7. Performance Optimization

- **SSR/SSG**: Landing page and marketing pages are statically generated at build time.
- **Dynamic imports**: Heavy components (admin uploader, analytics charts) load only when needed.
- **Image optimization**: Next.js `Image` component serves responsive, optimized images.
- **Audio streaming**: Supabase CDN streams MP3s directly; the player preloads only the first 5 seconds for preview.
- **Lazy loading**: Non-critical images and sections (e.g., “Related Albums”) lazy-load as the user scrolls.
- **Bundle analysis**: Use `next-bundle-analyzer` to keep an eye on package size.

## 8. Testing and Quality Assurance

### Unit & Integration Tests
- **Jest** + **React Testing Library** for components and hooks.
- Test user flows: logging in, playing a track, adding to favorites.

### End-to-End (E2E)
- **Cypress** scripts simulate real user journeys: preview playback, subscription checkout via Stripe test cards, download flow.

### Linting & Formatting
- **ESLint** with a shared config enforcing React best practices.
- **Prettier** for consistent code formatting.

### Visual Regression (Optional)
- **Storybook** with **Chromatic** checks to catch unintended UI changes.

## 9. Conclusion and Overall Frontend Summary

Anointa.com’s frontend combines Next.js and React for a fast, SEO-friendly experience. Tailwind CSS ensures a consistent gold/white/deep blue palette with modern typography. Component-based structure and Context/React Query for state make the code easy to maintain and extend. Routing is intuitive, and performance is boosted through SSR/SSG, code splitting, and CDN streaming. Finally, a thorough testing strategy (Jest, Cypress) and linting keep quality high. Together, these guidelines ensure the app stays scalable, maintainable, and delivers an uplifting gospel music experience to every user.