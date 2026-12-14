CREATE TABLE IF NOT EXISTS sw_users (id uuid PRIMARY KEY, email text UNIQUE NOT NULL, password_hash text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE IF NOT EXISTS sw_sessions (token_hash text PRIMARY KEY, user_id uuid NOT NULL REFERENCES sw_users(id) ON DELETE CASCADE, expires_at timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS sw_workspace (user_id uuid PRIMARY KEY REFERENCES sw_users(id) ON DELETE CASCADE, data jsonb NOT NULL, revision integer NOT NULL DEFAULT 1, updated_at timestamptz NOT NULL DEFAULT now());
