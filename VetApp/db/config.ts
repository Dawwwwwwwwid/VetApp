import { defineDb, defineTable, column, NOW } from 'astro:db';

// A login account. Owners (and later vets) each have one.
const User = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    // Used to log in, so it must be unique. Stored in lower case.
    email: column.text({ unique: true }),
    // scrypt hash stored as "salt:hash" in hex. Never the plain password.
    passwordHash: column.text(),
    role: column.text({ default: 'owner' }),
    createdAt: column.date({ default: NOW }),
  },
});

// A logged-in browser. The id is a SHA-256 hash of the cookie token, so someone
// who reads the database still can't use it to take over a session.
const Session = defineTable({
  columns: {
    id: column.text({ primaryKey: true }),
    userId: column.number({ references: () => User.columns.id }),
    expiresAt: column.date(),
  },
});

// Profile details for a pet owner, filled in at registration.
const Owner = defineTable({
  columns: {
    id: column.number({ primaryKey: true }),
    userId: column.number({ references: () => User.columns.id, unique: true }),
    name: column.text(),
    address: column.text({ optional: true }),
  },
});

export default defineDb({
  tables: { User, Session, Owner },
});
