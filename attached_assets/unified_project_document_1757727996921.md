# Unified Project Documentation

## Project Requirements Document

### 1. Project Overview
This project is a web-based music streaming service focused exclusively on gospel music called Anointa.com. It aims to deliver a clean, uplifting experience where users can discover, stream, and for paid subscribers, download a limited number of gospel tracks each month. The core problem it solves is offering a dedicated platform for gospel music fans who want both free, unlimited streaming and the option to own a few tracks, all within a controlled, high-quality catalog.

Our key objectives are to build a reliable, responsive web app that supports two plans—a free tier for unlimited streaming and 20-second previews for visitors, and a paid tier unlocking up to 10 MP3 downloads per billing cycle. Success will be measured by smooth authentication, seamless streaming and downloads via Supabase and Stripe integration, straightforward playlist and favorites management, and insightful analytics for admins. We’re building this to give gospel artists and listeners a focused, well-managed environment without clutter and with clear incentives to subscribe.

### 2. In-Scope vs. Out-of-Scope

In-Scope:
- Visitor preview of first 20 seconds of every track without authentication.
- User authentication and registration via Supabase Auth.
- Free plan: unlimited full streaming after login, no downloads.
- Paid plan: unlimited streaming plus up to 10 MP3 downloads per billing cycle.
- Admin-only catalog management portal for uploading tracks and metadata (artist name, song title, album title, release date, cover art, genre).
- Playlist creation and favorite-track marking for all authenticated users.
- Stripe integration for subscription sign-up, payment processing, and billing portal.
- Supabase Storage and Edge Functions for secure streaming and signed download URLs.
- Admin analytics dashboard for streams, downloads, and user growth metrics.
- Fully mobile-responsive design with specified branding (gold, white, deep blue, modern sans-serif body, script/serif headings).

Out-of-Scope:
- Public artist self-upload portal.
- Native iOS or Android apps.
- Royalty payments or complex licensing engine.
- Social features like following artists or sharing full songs externally.
- Geographic content restrictions at launch (we assume global availability).
- Free trials for paid plan (downloads activate immediately).

### 3. User Flow
When a visitor arrives at Anointa.com, they see featured gospel tracks with cover art and metadata displayed on a clean homepage. They can click play on any card to hear the first 20 seconds without logging in. If they attempt to play full tracks or access additional features, they are guided to sign up or log in through Supabase’s authentication system. Once authenticated, free users land on a personalized dashboard showing the full library and can stream any song in full. They can also create playlists and add favorites, with all data synced in real time.

Paid subscribers follow a similar path but see download icons next to tracks. When they tap download, a secure request checks their subscription status and download count in a Supabase Edge Function, then returns a signed URL for the MP3 file. In their account settings, users manage billing and view their remaining download allowance. Admins log in to a separate portal to upload new tracks, edit metadata, and view analytics dashboards for streams, downloads, and user growth.

### 4. Core Features
- **Visitor Previews:** Play first 20 seconds of any track without logging in.
- **Authentication & Authorization:** Email/password login and sign-up using Supabase Auth; free vs. paid plan enforcement via Stripe webhooks and Supabase Row Level Security.
- **Streaming & Storage:** Full track streaming for authenticated users from Supabase Storage, with CDN-backed performance.
- **Download Management:** Paid subscribers get up to 10 secure MP3 downloads per month via signed URLs and Edge Functions.
- **Playlist & Favorites:** Create, reorder, and delete playlists; mark and view favorite tracks, synced across devices.
- **Admin Catalog Portal:** Upload MP3 files and cover art, enter metadata fields, set track visibility.
- **Analytics Dashboard:** Admin-only view of streams, downloads, user growth, with date filtering and CSV export.
- **Plan & Billing Management:** Stripe integration for subscribing, updating payment methods, and canceling via Customer Portal.

### 5. Tech Stack & Tools
- **Frontend:** React for building a component-based UI, with responsive design and real-time updates using Supabase’s client library.
- **Backend & Database:** Supabase (PostgreSQL) for data storage, authentication, real-time sync, and Storage for media files.
- **Serverless Functions:** Supabase Edge Functions to verify subscriptions, generate signed download URLs, and log analytics.
- **Payments:** Stripe API for subscription plans, payment processing, and hosting the billing portal.
- **Development Tools:** Replit as the development IDE environment; Lovable.dev to assist with AI-driven code generation for front-end or full-stack scaffolding.

### 6. Non-Functional Requirements
- Performance: Page load time under 2 seconds on 4G connections; track play-start within 1 second.
- Security: HTTPS for all endpoints, JWT-based auth tokens, Supabase Row Level Security on database tables.
- Scalability: CDN-backed streaming via Supabase Storage; database indices on key columns (user_id, track_id).
- Availability: 99.9% uptime for streaming and authentication services.
- Compliance: PCI DSS compliance through Stripe for payment handling.

### 7. Constraints & Assumptions
- We rely on Supabase for auth, storage, and database; any service outage there affects core functionality.
- Stripe is assumed to handle all billing, so we defer subscription logic to Stripe webhooks.
- No geographic licensing restrictions at launch; future compliance may be needed.
- Admin manages all uploads; no automated ingestion or third-party catalogs.
- We assume a stable internet connection; offline use not supported.

### 8. Known Issues & Potential Pitfalls
- **Subscription Verification Delays:** Webhook latency could delay download access. Mitigation: fallback polling or caching subscription state.
- **Download Quota Race Conditions:** Simultaneous download requests might exceed allowance. Mitigation: database-level transactions in Edge Functions.
- **Catalog Metadata Errors:** Manual entry risks typos. Mitigation: input validation and required fields in admin portal.
- **High Traffic Spikes:** Launch events could overwhelm Supabase Storage. Mitigation: leverage CDN and set up auto-scaling or rate limits.

## App Flow Document

### Onboarding and Sign-In/Sign-Up
A visitor comes to Anointa.com and sees a clean landing page of featured gospel tracks. When they click play on a track, they hear a 20-second preview. If they want to listen to full songs or save favorites, they click a “Sign Up” or “Log In” button. They can register using email and password, or log in if they already have an account. After completing the sign-up form, they confirm their email and are directed to choose a plan if they want download privileges. To recover a lost password, they click “Forgot Password,” enter their email, receive a reset link, and set a new password. Signing out is done via a profile menu in the top right corner.

### Main Dashboard or Home Page
Once logged in, users land on their dashboard, which has a header with the Anointa logo, a sidebar for navigation (Home, Library, Playlists, Favorites, Account Settings), and a main content area showing a library of gospel tracks. Each track card shows cover art, artist name, song title, and a play button. Paid users also see a download icon. The search bar at the top allows filtering by artist, album, or genre. Clicking on menu items in the sidebar brings users to different sections—Library for browsing, Playlists for managing lists, Favorites for saved tracks, and Account Settings for billing and profile.

### Detailed Feature Flows and Page Transitions
In the Library, users can click play to hear full songs. Free users stream only; paid users can click download which triggers a request to an Edge Function that checks their subscription, updates their download count, and returns a signed URL. On the Playlists page, users see existing playlists and a “New Playlist” button. Clicking it opens a modal to name the playlist. After creation, they’re taken to that playlist’s page where they can search for tracks and add or remove songs. When users click a track in a playlist, it plays in a mini player at the bottom of the screen. Favorites works similarly but auto-populates with tracks marked by clicking a heart icon. Admins log into a separate /admin route where they upload MP3s and enter metadata in a form; after saving, the track appears in the public library.

### Settings and Account Management
In Account Settings, users see their plan (Free or Paid), next billing date, and download usage for the current cycle. They can update payment methods or cancel their subscription via an embedded Stripe Customer Portal widget. Profile info (name, email) can be edited here. Users click “Save” to commit changes, then return to the Library or Dashboard via a breadcrumb link or the sidebar.

### Error States and Alternate Paths
If a user tries to download more than ten songs in a billing period, they see a friendly notification banner explaining their limit and linking to the subscription page. With invalid login credentials, users get an inline error message prompting correction. Lost connectivity shows a full-page offline message with a retry button. If a signed URL expires during download, an error alert appears with a “Try Again” button that fetches a fresh URL.

### Conclusion and Overall App Journey
From landing on Anointa.com to streaming gospel music, users experience a smooth journey: previewing tracks, signing up, selecting a plan, and enjoying full streaming. Free users explore and create playlists, while paid users also download favorites. Admins keep the catalog fresh and monitor engagement through the analytics dashboard. This cohesive flow makes gospel music accessible and manageable for both listeners and administrators.

## Tech Stack Document

### Frontend Technologies
- React: Component-based UI framework enabling reusable UI elements and fast rendering.
- React Router: Handles client-side routing for smooth page transitions.
- Supabase JavaScript SDK: Provides real-time data sync, authentication, and storage operations.
- CSS Modules or Tailwind CSS: Ensures scoped styles or utility-first styling for consistency and maintainability.
- Lovable.dev: AI-driven scaffolding tool to speed up UI development.
- Replit IDE: Online development environment for collaborative coding and immediate previews.

### Backend Technologies
- Supabase (PostgreSQL): Primary relational database for storing users, tracks, playlists, and analytics.
- Supabase Auth: Manages user registration, login, password resets, and JWT tokens.
- Supabase Storage: Hosts MP3 files and cover art with CDN-backed performance.
- Supabase Edge Functions: Serverless functions that verify Stripe subscriptions, generate signed URLs, and log analytics.
- Stripe API & Webhooks: Manages subscription plans, payments, billing portal, and triggers database updates on events.

### Infrastructure and Deployment
- Hosting on Vercel or Netlify: Continuous deployment from GitHub with automatic builds on push.
- GitHub for Version Control: Branch-based workflow supporting pull requests and code reviews.
- CI/CD Pipeline: Automated testing and deployment on each merge to the main branch.
- Environment Variables: Securely stored API keys for Supabase and Stripe.

### Third-Party Integrations
- Stripe: Handles subscription creation, payment processing, and the billing portal for plan management.
- Supabase: Provides backend-as-a-service features (auth, database, storage, functions).
- Google Analytics or Mixpanel: Tracks page views, user engagement, and funnels.
- Sentry or LogRocket: Monitors frontend errors and performance issues in production.

### Security and Performance Considerations
- HTTPS Everywhere: Enforce secure connections for all client-server interactions.
- Row Level Security: Supabase policies to restrict data access by user role and subscription status.
- JWT Token Expiration: Short-lived tokens with refresh mechanisms for security.
- Lazy Loading & Code Splitting: Load only needed code chunks to speed up initial page loads.
- CDN Caching: Leverage Supabase CDN for fast media delivery.

### Conclusion and Overall Tech Stack Summary
Our stack combines React’s flexible front end with Supabase’s full-featured backend services and Stripe’s reliable payment infrastructure. This setup allows quick iterations, real-time features, and secure streaming and downloads at scale. Using AI tools like Lovable.dev and cloud IDEs like Replit accelerates development while GitHub-based CI/CD ensures stable, continuous delivery.

## Frontend Guidelines

### Frontend Architecture
The front end is built with React, using a component-based architecture that splits the UI into reusable pieces like TrackCard, PlaylistView, and Navbar. React Router manages navigation without full page reloads. We use the Supabase JS SDK for real-time data and auth actions. This structure supports scalability—adding new features means introducing new components or routes—and maintainability through clear separation of concerns.

### Design Principles
We focus on usability, ensuring intuitive controls for play, pause, download, and navigation. Accessibility is key: all interactive elements have ARIA labels, the color contrast meets WCAG AA standards, and we support keyboard navigation. Responsiveness guarantees that layouts adapt to mobile, tablet, and desktop screens, maintaining a clean look and easy touch targets.

### Styling and Theming
We follow a utility-first approach with Tailwind CSS, complemented by a global theme file defining our color palette (gold: #D4AF37, white: #FFFFFF, deep blue: #1E2A78), typography settings, and spacing scale. Headings use a script or serif font (e.g., Playfair Display) for elegance, while body text uses a modern, readable sans-serif (e.g., Inter). CSS variables manage theming, enabling easy updates.

### Component Structure
Components live in a `/components` folder organized by feature (e.g., `/components/Track`, `/components/Playlist`). Each component has its own folder with a `.jsx` file and optional `.module.css` or `.test.js` file. This modular layout promotes reusability and easier testing.

### State Management
We use React’s built-in Context API paired with the Supabase client for state like user info, subscription status, and current track. Local component state handles UI-specific data (e.g., modal open/closed). This approach keeps global state minimal and predictable.

### Routing and Navigation
React Router defines routes for `/`, `/library`, `/playlists`, `/favorites`, `/settings`, and `/admin`. ProtectedRoute wrappers check authentication and subscription state before rendering paid features. A top-level `AppRouter` component houses all route definitions.

### Performance Optimization
We employ lazy loading for large components like the Admin Dashboard and Analytics views using `React.lazy`. Code splitting ensures only needed chunks load per route. Images and cover art use Next.js-style or Tailwind-optimized responsive `<img>` elements. The Supabase CDN speeds up media fetching.

### Testing and Quality Assurance
Unit tests use Jest and React Testing Library for critical components (TrackCard, PlaylistForm). Integration tests verify flows like sign-up and streaming. End-to-end tests run on Cypress to simulate user journeys: sign-up, play track, download, and logout. Linting with ESLint and formatting with Prettier keep code consistent.

### Conclusion and Overall Frontend Summary
These guidelines ensure a maintainable, high-performance, and accessible front end. By combining React’s component model with a clear design system, robust state management, real-time data from Supabase, and thorough testing, we align our frontend with Anointa.com’s goal of offering an uplifting and reliable gospel music experience.

## Implementation Plan

- Set up GitHub repository and connect to Replit for development environment.
- Initialize React project, install dependencies (React Router, Supabase SDK, Tailwind CSS, Stripe.js).
- Configure Supabase project: set up Auth, Database schema (users, tracks, playlists, analytics), Storage buckets, and Edge Functions boilerplate.
- Integrate Stripe: create products and plans, configure webhooks, and add Customer Portal settings.
- Build authentication flows: sign-up, login, password reset, and ProtectedRoute component.
- Develop core UI components: TrackCard, Player, PlaylistView, FavoritesView, Navbar, Sidebar.
- Implement Library page with search and filter by metadata.
- Create playlist and favorites management logic with real-time Supabase subscriptions.
- Build download flow: Edge Function to verify subscription and generate signed URL, integrate download icon in UI.
- Develop admin portal: secured route, track upload form, metadata input, and list of existing tracks.
- Create analytics dashboard: queries for streams, downloads, user growth, date filtering, CSV export.
- Style application: apply Tailwind theme, fonts, responsive breakpoints, and ensure accessibility.
- Write tests: unit tests for components, integration tests for flows, end-to-end tests for user journeys.
- Set up CI/CD: GitHub Actions for linting, testing, and deployment to Vercel or Netlify.
- Monitor and optimize: integrate Sentry or LogRocket, review analytics, and adjust performance (lazy loading, code splitting).
- Final QA and launch: perform cross-device tests, fix any bugs, and roll out Anointa.com publicly.
