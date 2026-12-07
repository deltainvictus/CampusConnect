
CREATE TABLE used_refresh_tokens (
    token_hash TEXT PRIMARY KEY,

    family_id UUID NOT NULL,

    expires_at TIMESTAMPTZ NOT NULL,

    used_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX used_refresh_tokens_family_idx
ON used_refresh_tokens(family_id);

CREATE INDEX used_refresh_tokens_expiry_idx
ON used_refresh_tokens(expires_at);
