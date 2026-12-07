
import pool from "../config/database.js";

// Find user by email.
export const findUserByEmail = async (email) => {
  const result = await pool.query(
    `SELECT * FROM users WHERE LOWER(email) = LOWER($1)`,
    [email]
  );

  return result.rows[0] || null;
};

// Find user by registration number.
export const findUserByRegistrationNumber = async (registrationNumber) => {
  const result = await pool.query(
    `SELECT id FROM users WHERE registration_number = $1`,
    [registrationNumber]
  );

  return result.rows[0] || null;
};

// Find user for login.
export const findUserForLogin = async (email) => {
  const result = await pool.query(
    `SELECT id, full_name, email, password_hash, email_verified, role
     FROM users
     WHERE LOWER(email) = LOWER($1)`,
    [email]
  );

  return result.rows[0] || null;
};

// Find authenticated user by ID.
export const findUserById = async (userId) => {
  const result = await pool.query(
    `SELECT id, full_name, email, registration_number,
            branch, academic_year, email_verified, role
     FROM users
     WHERE id = $1`,
    [userId]
  );

  return result.rows[0] || null;
};

// Create user and initial OTP in one transaction.
export const createPendingUserWithOtp = async ({
  fullName,
  email,
  passwordHash,
  registrationNumber,
  branch,
  academicYear,
  otpHash,
  expiresAt,
}) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const userResult = await client.query(
      `INSERT INTO users (
        full_name, email, password_hash,
        registration_number, branch, academic_year,
        email_verified
      )
      VALUES ($1, $2, $3, $4, $5, $6, FALSE)
      RETURNING id, full_name, email, registration_number,
                branch, academic_year, email_verified`,
      [
        fullName,
        email,
        passwordHash,
        registrationNumber,
        branch,
        academicYear,
      ]
    );

    const user = userResult.rows[0];

    await client.query(
      `INSERT INTO email_verification_otps (
        user_id, otp_hash, expires_at
      )
      VALUES ($1, $2, $3)`,
      [user.id, otpHash, expiresAt]
    );

    await client.query("COMMIT");

    return user;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

// Create a new OTP and invalidate previous active OTPs.
export const createOtpForUser = async ({
  userId,
  otpHash,
  expiresAt,
}) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await client.query(
      `UPDATE email_verification_otps
       SET consumed_at = NOW()
       WHERE user_id = $1
         AND consumed_at IS NULL`,
      [userId]
    );

    const result = await client.query(
      `INSERT INTO email_verification_otps (
        user_id, otp_hash, expires_at
      )
      VALUES ($1, $2, $3)
      RETURNING id, user_id, expires_at`,
      [userId, otpHash, expiresAt]
    );

    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

// Retrieve the latest usable OTP.
export const findLatestActiveOtp = async (userId) => {
  const result = await pool.query(
    `SELECT *
     FROM email_verification_otps
     WHERE user_id = $1
       AND consumed_at IS NULL
       AND expires_at > NOW()
       AND attempts < 5
     ORDER BY created_at DESC
     LIMIT 1`,
    [userId]
  );

  return result.rows[0] || null;
};

// Increment failed OTP attempts.
export const incrementOtpAttempts = async (otpId) => {
  const result = await pool.query(
    `UPDATE email_verification_otps
     SET attempts = attempts + 1
     WHERE id = $1
       AND attempts < 5
       AND consumed_at IS NULL
       AND expires_at > NOW()
     RETURNING attempts`,
    [otpId]
  );

  return result.rows[0] || null;
};

// Atomically consume OTP and activate account.
export const verifyOtpAndActivate = async (userId, otpId) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const otpResult = await client.query(
      `UPDATE email_verification_otps
       SET consumed_at = NOW()
       WHERE id = $1
         AND user_id = $2
         AND consumed_at IS NULL
         AND expires_at > NOW()
         AND attempts < 5
       RETURNING id`,
      [otpId, userId]
    );

    if (otpResult.rowCount === 0) {
      await client.query("ROLLBACK");
      return null;
    }

    const userResult = await client.query(
      `UPDATE users
       SET email_verified = TRUE,
           updated_at = NOW()
       WHERE id = $1
       RETURNING id, full_name, email,
                 registration_number, branch,
                 academic_year, email_verified, role`,
      [userId]
    );

    if (userResult.rowCount === 0) {
      throw new Error("User not found");
    }

    await client.query("COMMIT");

    return userResult.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};


// Create a new login session.
export const createSession = async ({
  userId,
  refreshTokenHash,
  expiresAt,
}) => {
  const result = await pool.query(
    `INSERT INTO user_sessions (
      user_id,
      refresh_token_hash,
      expires_at
    )
    VALUES ($1, $2, $3)
    RETURNING id, user_id, family_id, expires_at`,
    [userId, refreshTokenHash, expiresAt]
  );

  return result.rows[0];
};

// Rotate a refresh token atomically.
// Returns: rotated, reuse_detected, or invalid.
export const rotateRefreshToken = async ({
  oldTokenHash,
  newTokenHash,
  newExpiresAt,
}) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Lock the current session so concurrent refreshes cannot
    // successfully rotate the same token.
    const sessionResult = await client.query(
      `SELECT id, user_id, family_id, expires_at, revoked_at
       FROM user_sessions
       WHERE refresh_token_hash = $1
       FOR UPDATE`,
      [oldTokenHash]
    );

    const session = sessionResult.rows[0];

    if (session) {
      if (
        session.revoked_at ||
        new Date(session.expires_at) <= new Date()
      ) {
        await client.query("COMMIT");
        return { status: "invalid" };
      }

      // Record the old token hash before replacing it.
      await client.query(
        `INSERT INTO used_refresh_tokens (
          token_hash, family_id, expires_at
        )
        VALUES ($1, $2, $3)
        ON CONFLICT (token_hash) DO NOTHING`,
        [oldTokenHash, session.family_id, session.expires_at]
      );

      const updateResult = await client.query(
        `UPDATE user_sessions
         SET refresh_token_hash = $1,
             expires_at = $2,
             last_used_at = NOW()
         WHERE id = $3
           AND revoked_at IS NULL
         RETURNING id, user_id, family_id, expires_at`,
        [newTokenHash, newExpiresAt, session.id]
      );

      if (updateResult.rowCount !== 1) {
        throw new Error("Unable to rotate refresh token");
      }

      await client.query("COMMIT");

      return {
        status: "rotated",
        session: updateResult.rows[0],
      };
    }

    // The token isn't current. Check whether it was already used.
    const usedResult = await client.query(
      `SELECT family_id
       FROM used_refresh_tokens
       WHERE token_hash = $1
        AND expires_at > NOW()
       FOR UPDATE`,
      [oldTokenHash]
    );

    const usedToken = usedResult.rows[0];

    if (usedToken) {
      // Reuse of an already rotated token: revoke the entire family.
      await client.query(
        `UPDATE user_sessions
         SET revoked_at = NOW()
         WHERE family_id = $1
           AND revoked_at IS NULL`,
        [usedToken.family_id]
      );

      await client.query("COMMIT");

      return { status: "reuse_detected" };
    }

    await client.query("COMMIT");

    return { status: "invalid" };
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

// Revoke a particular login session using its current token hash.
export const revokeSessionByTokenHash = async (tokenHash) => {
  const result = await pool.query(
    `UPDATE user_sessions
     SET revoked_at = NOW()
     WHERE refresh_token_hash = $1
       AND revoked_at IS NULL
     RETURNING id`,
    [tokenHash]
  );

  return result.rowCount > 0;
};

// Revoke all active sessions belonging to a user.
export const revokeAllUserSessions = async (userId) => {
  const result = await pool.query(
    `UPDATE user_sessions
     SET revoked_at = NOW()
     WHERE user_id = $1
       AND revoked_at IS NULL
     RETURNING id`,
    [userId]
  );

  return result.rowCount;
};
