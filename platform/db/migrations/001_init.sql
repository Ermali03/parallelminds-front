-- ParallelMinds platform: the team, our clients, and everything we build and run for them.
-- Each migration runs in one transaction (scripts/migrate.mjs), so files carry no BEGIN/COMMIT.

CREATE EXTENSION IF NOT EXISTS citext;

-- Keeps updated_at honest without every query having to remember it.
CREATE FUNCTION touch_updated_at() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END $$;

-- Team ----------------------------------------------------------------------

CREATE TYPE user_role AS ENUM ('admin', 'member');

CREATE TABLE users (
  id                   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email                citext NOT NULL UNIQUE,
  name                 text NOT NULL CHECK (length(name) BETWEEN 1 AND 120),
  role                 user_role NOT NULL DEFAULT 'member',
  password_hash        text NOT NULL,                       -- scrypt$N$r$p$salt$hash
  password_changed_at  timestamptz NOT NULL DEFAULT now(),
  is_active            boolean NOT NULL DEFAULT true,
  last_login_at        timestamptz,
  created_at           timestamptz NOT NULL DEFAULT now()
);

-- Only the SHA-256 of the cookie token is stored, so a database leak cannot be replayed as a login.
CREATE TABLE sessions (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       uuid NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  token_hash    text NOT NULL UNIQUE,
  user_agent    text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  last_seen_at  timestamptz NOT NULL DEFAULT now(),
  expires_at    timestamptz NOT NULL,
  revoked_at    timestamptz
);
CREATE INDEX sessions_user_idx ON sessions (user_id) WHERE revoked_at IS NULL;

-- Sign-in attempts: rate limiting and a security trail.
CREATE TABLE auth_events (
  id     bigserial PRIMARY KEY,
  event  text NOT NULL CHECK (event IN ('login_ok', 'login_failed', 'logout')),
  email  citext,
  ip     text,
  at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX auth_events_ip_idx ON auth_events (ip, at DESC);
CREATE INDEX auth_events_email_idx ON auth_events (email, at DESC);

-- Clients -------------------------------------------------------------------

CREATE TYPE client_status AS ENUM ('lead', 'onboarding', 'active', 'paused', 'former');

CREATE TABLE clients (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name          text NOT NULL,
  legal_name    text,
  industry      text,
  status        client_status NOT NULL DEFAULT 'active',
  email         citext,
  phone         text,
  city          text,
  country       text,
  tax_id        text,
  manager_id    uuid REFERENCES users (id) ON DELETE SET NULL,
  client_since  date,
  notes         text,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX clients_status_idx ON clients (status);
CREATE TRIGGER clients_touch BEFORE UPDATE ON clients FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TABLE contacts (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id   uuid NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  name        text NOT NULL,
  role        text,
  email       citext,
  phone       text,
  is_primary  boolean NOT NULL DEFAULT false,
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX contacts_client_idx ON contacts (client_id);
CREATE UNIQUE INDEX contacts_one_primary_idx ON contacts (client_id) WHERE is_primary;

CREATE TABLE notes (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id   uuid NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  author_id   uuid REFERENCES users (id) ON DELETE SET NULL,
  body        text NOT NULL CHECK (length(body) BETWEEN 1 AND 5000),
  created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX notes_client_idx ON notes (client_id, created_at DESC);

-- Services: what a client pays us for. Recurring work feeds monthly recurring revenue.

CREATE TYPE service_kind AS ENUM ('website', 'website_care', 'social_media', 'seo', 'ads', 'branding', 'hosting', 'content', 'other');
CREATE TYPE billing_cycle AS ENUM ('monthly', 'quarterly', 'yearly', 'one_time');
CREATE TYPE service_status AS ENUM ('active', 'paused', 'ended');

CREATE TABLE services (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id      uuid NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  kind           service_kind NOT NULL,
  name           text NOT NULL,
  price_cents    integer NOT NULL DEFAULT 0 CHECK (price_cents >= 0),
  billing_cycle  billing_cycle NOT NULL DEFAULT 'monthly',
  status         service_status NOT NULL DEFAULT 'active',
  started_on     date,
  notes          text,
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX services_client_idx ON services (client_id);
CREATE TRIGGER services_touch BEFORE UPDATE ON services FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

-- What one service is worth per month, in cents. One-time work is not recurring revenue.
CREATE FUNCTION monthly_cents(price integer, cycle billing_cycle) RETURNS integer
LANGUAGE sql IMMUTABLE PARALLEL SAFE AS $$
  SELECT CASE cycle
    WHEN 'monthly'   THEN price
    WHEN 'quarterly' THEN round(price / 3.0)::integer
    WHEN 'yearly'    THEN round(price / 12.0)::integer
    ELSE 0
  END
$$;

-- Websites ------------------------------------------------------------------

CREATE TYPE website_status AS ENUM ('planned', 'in_development', 'live', 'archived');

CREATE TABLE websites (
  id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id          uuid NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  domain             citext NOT NULL UNIQUE,              -- host only: example.com or www.example.com
  stack              text,                                -- Next.js, WordPress, Shopify, …
  hosting            text,                                -- Vercel, Hostinger, …
  repository_url     text,
  status             website_status NOT NULL DEFAULT 'in_development',
  launched_on        date,
  domain_renews_on   date,
  hosting_renews_on  date,
  notes              text,
  created_at         timestamptz NOT NULL DEFAULT now(),
  updated_at         timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, client_id)                                  -- lets tasks prove a website belongs to their client
);
CREATE INDEX websites_client_idx ON websites (client_id);
CREATE TRIGGER websites_touch BEFORE UPDATE ON websites FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

-- Uptime and certificate history, written by the daily monitor and the "Check now" button.
CREATE TABLE website_checks (
  id              bigserial PRIMARY KEY,
  website_id      uuid NOT NULL REFERENCES websites (id) ON DELETE CASCADE,
  checked_at      timestamptz NOT NULL DEFAULT now(),
  ok              boolean NOT NULL,
  status_code     smallint,
  response_ms     integer,
  ssl_expires_at  timestamptz,
  error           text
);
CREATE INDEX website_checks_latest_idx ON website_checks (website_id, checked_at DESC);

-- Social media --------------------------------------------------------------

CREATE TYPE social_platform AS ENUM ('instagram', 'facebook', 'tiktok', 'linkedin', 'youtube', 'x', 'pinterest', 'google_business');

CREATE TABLE social_accounts (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id       uuid NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  platform        social_platform NOT NULL,
  handle          text NOT NULL,
  url             text,
  is_managed      boolean NOT NULL DEFAULT true,          -- false: we only keep it on file
  posts_per_week  smallint CHECK (posts_per_week BETWEEN 0 AND 50),
  notes           text,
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  UNIQUE (client_id, platform, handle),
  UNIQUE (id, client_id)
);
CREATE TRIGGER social_accounts_touch BEFORE UPDATE ON social_accounts FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

CREATE TYPE post_status AS ENUM ('idea', 'draft', 'in_review', 'approved', 'scheduled', 'published');

CREATE TABLE posts (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id    uuid NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  title        text NOT NULL,
  caption      text,
  status       post_status NOT NULL DEFAULT 'idea',
  publish_at   timestamptz,
  assignee_id  uuid REFERENCES users (id) ON DELETE SET NULL,
  asset_url    text,                                      -- Drive, Canva or Figma link to the creative
  created_by   uuid REFERENCES users (id) ON DELETE SET NULL,
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (id, client_id)
);
CREATE INDEX posts_client_idx ON posts (client_id);
CREATE INDEX posts_publish_idx ON posts (publish_at);
CREATE TRIGGER posts_touch BEFORE UPDATE ON posts FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

-- Which accounts a post goes out on. The composite keys guarantee both belong to the same client.
CREATE TABLE post_channels (
  post_id     uuid NOT NULL,
  account_id  uuid NOT NULL,
  client_id   uuid NOT NULL,
  PRIMARY KEY (post_id, account_id),
  FOREIGN KEY (post_id, client_id) REFERENCES posts (id, client_id) ON DELETE CASCADE,
  FOREIGN KEY (account_id, client_id) REFERENCES social_accounts (id, client_id) ON DELETE CASCADE
);

-- Work ----------------------------------------------------------------------

CREATE TYPE task_kind AS ENUM ('build', 'maintenance', 'content', 'seo', 'support', 'other');
CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'review', 'done');
CREATE TYPE task_priority AS ENUM ('low', 'normal', 'high', 'urgent');

CREATE TABLE tasks (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id     uuid NOT NULL REFERENCES clients (id) ON DELETE CASCADE,
  website_id    uuid,
  title         text NOT NULL,
  description   text,
  kind          task_kind NOT NULL DEFAULT 'maintenance',
  status        task_status NOT NULL DEFAULT 'todo',
  priority      task_priority NOT NULL DEFAULT 'normal',
  assignee_id   uuid REFERENCES users (id) ON DELETE SET NULL,
  due_on        date,
  completed_at  timestamptz,
  created_by    uuid REFERENCES users (id) ON DELETE SET NULL,
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  FOREIGN KEY (website_id, client_id) REFERENCES websites (id, client_id) ON DELETE SET NULL (website_id)
);
CREATE INDEX tasks_client_idx ON tasks (client_id);
CREATE INDEX tasks_open_idx ON tasks (status, due_on) WHERE status <> 'done';
CREATE INDEX tasks_assignee_idx ON tasks (assignee_id) WHERE status <> 'done';
CREATE TRIGGER tasks_touch BEFORE UPDATE ON tasks FOR EACH ROW EXECUTE FUNCTION touch_updated_at();

-- completed_at follows status, whoever changes it.
CREATE FUNCTION tasks_track_completion() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.completed_at := CASE WHEN NEW.status = 'done' THEN coalesce(NEW.completed_at, now()) END;
  RETURN NEW;
END $$;
CREATE TRIGGER tasks_completion BEFORE INSERT OR UPDATE OF status ON tasks FOR EACH ROW EXECUTE FUNCTION tasks_track_completion();

-- Activity ------------------------------------------------------------------

-- Human-readable trail of who changed what, shown on the dashboard and on each client.
CREATE TABLE activity (
  id         bigserial PRIMARY KEY,
  actor_id   uuid REFERENCES users (id) ON DELETE SET NULL,
  client_id  uuid REFERENCES clients (id) ON DELETE CASCADE,
  entity     text NOT NULL,
  entity_id  text,
  action     text NOT NULL,
  summary    text NOT NULL,
  at         timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX activity_at_idx ON activity (at DESC);
CREATE INDEX activity_client_idx ON activity (client_id, at DESC);
