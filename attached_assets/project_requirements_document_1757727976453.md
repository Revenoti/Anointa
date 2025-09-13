# Project Requirements Document for [Anointa.com](http://Anointa.com)

## 1. Project Overview

Anointa.com is a niche gospel music streaming service built to deliver an uplifting and curated listening experience for gospel music fans worldwide. Visitors can preview the first 20 seconds of any track without signing up; free members can stream full songs without downloads; paid subscribers enjoy both streaming and up to 10 MP3 downloads per month. An admin-only portal handles track uploads and metadata management, ensuring a high-quality, cohesive catalog.

This service is being built to fill a gap in the gospel music market by offering a dedicated platform that balances discovery (through previews and unlimited streaming) with monetization (through downloads and subscriptions). Success will be measured by user growth, engagement metrics (streams, downloads, playlist creations), subscription conversions, and smooth, reliable playback with minimal load times.

## 2. In-Scope vs. Out-of-Scope

### In-Scope (MVP v1)

*   Public-facing landing page showcasing featured tracks and metadata.
*   20-second preview playback for all visitors.
*   User authentication (email/password) via Supabase.
*   Plan selection: Free (unlimited streaming) vs. Paid (streaming + 10 downloads/mo).
*   Stripe integration for subscription payments and billing.
*   Full-streaming for authenticated users.
*   Secure MP3 downloads (up to 10 per billing cycle) for paid subscribers.
*   User libraries: create playlists, mark favorites.
*   Admin panel for uploading tracks, editing metadata (artist, title, album, release date, cover art, genre), and managing visibility.
*   Analytics dashboard (admin-only) tracking streams, downloads, user count.
*   Mobile-responsive web design with the chosen color palette and typography.

### Out-of-Scope (Phase 1)

*   Artist self-upload portal.
*   Social features (following artists, sharing links, comments).
*   Native iOS or Android apps.
*   Royalty-reporting automation or third-party licensing integrations.
*   Third-party social logins (e.g., Google, Facebook).
*   In-app messaging or community forums.

## 3. User Flow

When a visitor lands on Anointa.com, they see a clean homepage featuring curated gospel tracks with cover art, artist name, song title, album info, release date, and genre. Each track card has a “Play Preview” button that instantly streams the first 20 seconds. Scrolling reveals playlists and a call-to-action to sign up for more access.

If a user clicks beyond 20 seconds, they’re prompted to register or log in. After authentication, free members land on a dashboard showing the full library, search/filter controls, “New Playlist” and “Favorites” buttons. They can stream any song in full. Paid subscribers additionally see a download icon next to each track; tapping it checks their remaining allowance, generates a signed URL via a Supabase Edge Function, and starts the MP3 download. Users manage subscriptions and view download counts in Account Settings with Stripe Customer Portal integration.

## 4. Core Features

*   **Authentication & Authorization**\
    • Supabase Email/Password login for all users\
    • Public 20-second preview for unauthenticated visitors\
    • Role-based access: Free vs. Paid subscriber entitlements
*   **Subscription & Payment**\
    • Stripe Checkout for plan purchases\
    • Automatic billing cycles, immediate activation of download rights\
    • Stripe webhooks update subscription status in Supabase
*   **Music Storage & Streaming**\
    • Supabase Storage buckets for MP3s and cover art\
    • CDN-backed streaming endpoints\
    • Edge Function to serve time-limited URLs for downloads
*   **Preview & Full Playback Controls**\
    • 20-second previews for everyone\
    • Unlimited streaming for authenticated free & paid users
*   **Download Management**\
    • Paid users: up to 10 MP3 downloads per billing cycle\
    • Real-time quota checks and user notifications\
    • Download logs stored in Supabase for analytics
*   **User Library**\
    • Create, rename, delete playlists\
    • Add/remove tracks in playlists\
    • Mark/unmark favorites
*   **Admin Catalog Management**\
    • Admin dashboard for uploading MP3s and cover art\
    • Metadata entry: artist, song, album, release date, genre\
    • Track visibility toggles
*   **Analytics Dashboard**\
    • Global and per-track streams & downloads\
    • User growth charts\
    • CSV export for reporting
*   **Responsive UI & Branding**\
    • Mobile-responsive design (gold, white, deep blue palette)\
    • Modern sans-serif body font + elegant script/serif headings

## 5. Tech Stack & Tools

*   **Frontend**\
    • React (CRA or Next.js)\
    • Tailwind CSS or styled-components for styling\
    • Lovable.dev integration for scaffolded UI components\
    • Replit IDE for collaborative development
*   **Backend & Database**\
    • Supabase Auth (PostgreSQL)\
    • Supabase Storage & CDN\
    • Supabase Edge Functions (serverless business logic)
*   **Payments**\
    • Stripe API (Checkout, Webhooks, Customer Portal)
*   **Developer Tools**\
    • Replit as primary IDE\
    • GitHub/Git integration within Replit\
    • Optional: Sentry for error monitoring

## 6. Non-Functional Requirements

*   **Performance**\
    • Page load time under 2 seconds on 3G networks\
    • Audio playback start within 1 second
*   **Security**\
    • HTTPS everywhere\
    • Supabase Row Level Security (RLS) for protecting downloads & metadata\
    • Stripe webhooks verified via signature
*   **Compliance**\
    • GDPR-ready data handling (user consent for tracking)\
    • Global streaming compliance—review licenses as needed
*   **Usability**\
    • Intuitive navigation and player controls\
    • Accessible color contrasts and font sizes

## 7. Constraints & Assumptions

*   Supabase services (Auth, Storage, Edge Functions) are available and scalable.
*   Stripe supports all target markets for billing.
*   Admin-only uploads: no third-party artist portal in v1.
*   Global launch assumed; licensing obligations to be handled later.
*   Users have stable internet for streaming.

## 8. Known Issues & Potential Pitfalls

*   **API Rate Limits**: Supabase or Stripe quotas could throttle under heavy load.\
    *Mitigation*: Implement in-memory caching of metadata; batch webhook processing.
*   **Download Abuse**: Paid users sharing signed URLs.\
    *Mitigation*: Use time-limited, single-use signed URLs; monitor IP anomalies.
*   **Large File Sizes**: High-bandwidth costs for MP3 streaming.\
    *Mitigation*: Host on CDN; enforce bitrate limits if needed.
*   **Cross-region Licensing**: Future legal restrictions per country.\
    *Mitigation*: Build geofencing hooks into streaming Edge Functions.

This document serves as the definitive guide for building Anointa.com’s first version. All subsequent technical specifications (Tech Stack, Frontend Guidelines, Backend Structure, App Flowcharts, Security Guidelines) should align directly with these requirements.
