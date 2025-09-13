# Backend Structure Document for Anointa.com

This document explains the backend setup for Anointa.com, a gospel music streaming service. It covers architecture, databases, APIs, hosting, infrastructure, security, monitoring, and maintenance in plain language.

## 1. Backend Architecture

**Overall Design**
- We use Supabase as the core backend platform. Supabase gives us:
  - **Authentication** (user sign-up, login, session management)
  - **PostgreSQL database** (data storage)
  - **Object Storage** (music files, cover art)
  - **Edge Functions** (serverless functions for custom logic)
- **Stripe API** handles all payment workflows and subscription management.
- The architecture is service-oriented:  
  - Supabase auto-generated REST endpoints handle standard data operations (CRUD).  
  - Edge Functions implement business rules (streaming limits, download authorization, webhooks).

**Scalability**  
- Supabase runs on a managed cloud platform with automatic scaling.  
- Object Storage is backed by a CDN, so media files load quickly worldwide.  
- Edge Functions run in serverless containers, spinning up on demand.

**Maintainability**  
- Clear separation between data (PostgreSQL), business logic (Edge Functions), and third-party services (Stripe).  
- Environment variables store keys and URLs, so we can update configuration without code changes.  
- Database migrations keep schema changes organized.

**Performance**  
- Indexed database tables for fast lookups (tracks by artist, user playlists, etc.).  
- CDN delivers audio and images from servers close to users.  
- Edge Functions cache frequent responses where possible.

## 2. Database Management

**Technology**
- PostgreSQL (SQL) hosted by Supabase.
- Supabase Storage for MP3 files and cover art (backed by a global CDN).

**Data Organization & Access**
- Data is normalized into separate tables for users, tracks, artists, albums, playlists, and analytics.
- Supabase Row Level Security (RLS) ensures users only see or modify their own data.
- Backups run daily; point-in-time recovery is enabled.

**Best Practices**
- Use database indexes on frequently queried fields (user_id, track_id, subscription_status).  
- Enforce foreign key constraints to maintain data integrity.  
- Archive old analytics data periodically to keep tables lean.

## 3. Database Schema

### Human-Readable Overview
- **users**: personal info, plan status
- **plans**: free vs. paid feature definitions
- **subscriptions**: link between user and Stripe subscription
- **artists**: artist name and metadata
- **albums**: album details, cover art links
- **tracks**: song details, file URLs, preview URLs
- **playlists**: user-created list of tracks
- **playlist_tracks**: mapping table between playlists and tracks
- **favorites**: tracks users have marked as favorites
- **analytics**: records of streams and downloads per track

### SQL Schema (PostgreSQL)
```sql
CREATE TABLE users (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email          text UNIQUE NOT NULL,
  password_hash  text NOT NULL,
  full_name      text,
  plan_id        uuid REFERENCES plans(id),
  created_at     timestamptz DEFAULT now()
);

CREATE TABLE plans (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name           text UNIQUE NOT NULL,
  can_stream     boolean NOT NULL,
  can_download   boolean NOT NULL,
  price_cents    integer NOT NULL,
  currency       text NOT NULL,
  stripe_price_id text NOT NULL
);

CREATE TABLE subscriptions (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          uuid REFERENCES users(id),
  stripe_sub_id    text UNIQUE NOT NULL,
  status           text NOT NULL,
  started_at       timestamptz,
  canceled_at      timestamptz
);

CREATE TABLE artists (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name           text NOT NULL,
  bio            text,
  created_at     timestamptz DEFAULT now()
);

CREATE TABLE albums (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id      uuid REFERENCES artists(id),
  title          text NOT NULL,
  release_date   date,
  cover_url      text,
  created_at     timestamptz DEFAULT now()
);

CREATE TABLE tracks (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  album_id       uuid REFERENCES albums(id),
  title          text NOT NULL,
  file_url       text NOT NULL,
  preview_url    text NOT NULL,
  duration_secs  integer NOT NULL,
  created_at     timestamptz DEFAULT now()
);

CREATE TABLE playlists (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        uuid REFERENCES users(id),
  name           text NOT NULL,
  created_at     timestamptz DEFAULT now()
);

CREATE TABLE playlist_tracks (
  playlist_id    uuid REFERENCES playlists(id),
  track_id       uuid REFERENCES tracks(id),
  added_at       timestamptz DEFAULT now(),
  PRIMARY KEY (playlist_id, track_id)
);

CREATE TABLE favorites (
  user_id        uuid REFERENCES users(id),
  track_id       uuid REFERENCES tracks(id),
  favorited_at   timestamptz DEFAULT now(),
  PRIMARY KEY (user_id, track_id)
);

CREATE TABLE analytics (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id        uuid REFERENCES users(id),
  track_id       uuid REFERENCES tracks(id),
  action         text NOT NULL,   -- 'stream' or 'download'
  timestamp      timestamptz DEFAULT now()
);
```

## 4. API Design and Endpoints

We rely on two layers of APIs:

1. **Supabase Auto-Generated REST** (CRUD on tables)
   - Users, tracks, playlists, favorites, etc.
   - Built-in support for filtering, sorting, pagination.
   - Examples:
     - GET  /rest/v1/tracks?select=*
     - POST /rest/v1/playlists (body: { name, user_id })

2. **Edge Functions** (custom logic)
   - **/auth/signup**: create user account
   - **/auth/login**: user login flow
   - **/stream/:track_id**: enforce plan limits, return signed URL
   - **/download/:track_id**: check subscription, return signed URL
   - **/stripe/webhook**: handle Stripe events (subscription created, canceled)
   - **/admin/upload**: protected endpoint for adding new tracks and metadata
   - **/analytics/record**: log a stream or download event

Each function enforces authentication and authorization, returning clear messages on errors.

## 5. Hosting Solutions

- **Supabase Cloud** for database, auth, storage, and edge functions.  
  - Fully managed, with SLA-backed uptime.  
  - Automatic backups and scaling.
- **Vercel or Netlify** (optional) for hosting a small serverless proxy or admin panel, if we outgrow Edge Functions alone.

Benefits:
- No servers to maintain.
- Pay for what you use.
- Global distribution for low latency.

## 6. Infrastructure Components

- **Content Delivery Network (CDN):** Supabase Storage provides built-in CDN for fast media delivery.
- **Load Balancer:** Handled transparently by Supabase and Vercel/Netlify.
- **Caching:** HTTP caching headers on static assets; in-function caching in Edge Functions for popular tracks.
- **Object Storage:** Supabase Storage buckets for audio and images, with lifecycle rules for cleanup.

These components work together to deliver files quickly, balance user requests, and keep costs low.

## 7. Security Measures

- **Transport Security:** HTTPS everywhere.
- **Authentication:** Supabase Auth issues JWT tokens stored in secure, HTTP-only cookies or local storage.
- **Authorization:** Postgres Row Level Security ensures users can only access their own data.  
- **Signed URLs:** Time-limited, single-use links for streaming and downloads.
- **Stripe Webhook Verification:** Validate signature header on each webhook event.
- **Environment Variables:** Secrets (API keys, database URL) never checked into code.
- **Data Encryption:** At-rest encryption on Supabase; in-transit encryption with TLS.

## 8. Monitoring and Maintenance

- **Supabase Dashboard:** Real-time metrics on database performance, storage usage, and function logs.
- **Error Tracking:** Integrate with Sentry or LogRocket for Edge Function errors.
- **Analytics Reporting:** Custom SQL queries and Supabase Charts for admin dashboards.
- **Backups & Migrations:**  
  - Daily automated backups.  
  - Versioned migration scripts in Git.
- **CI/CD Pipeline:**  
  - GitHub Actions or GitLab CI runs tests, lints code, and deploys new Edge Functions on push.

## 9. Conclusion and Overall Backend Summary

Anointa.com’s backend combines the power of Supabase and Stripe to deliver a scalable, maintainable, and secure gospel music streaming service.  
- **Supabase** manages users, data, storage, and serverless logic with minimal overhead.  
- **Stripe** seamlessly handles payments and subscriptions.  
- **CDN, caching, and edge computing** ensure low-latency audio delivery worldwide.  
- **Robust security** and **monitoring** guard user data and keep the service reliable.  

This setup meets all project goals: free and paid streaming, full and preview playback, downloads for subscribers, analytics for royalties, and a clear admin workflow for catalog management.