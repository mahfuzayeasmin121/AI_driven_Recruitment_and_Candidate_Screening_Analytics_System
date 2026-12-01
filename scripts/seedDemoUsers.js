import "dotenv/config";

import { db } from "../src/lib/db.js";
import { hashPassword } from "../src/lib/auth.js";
import { users } from "../src/lib/schema.js";

const demoUsers = [
  {
    name: "Demo Recruiter",
    email: "demo.admin@example.com",
    password: "DemoAdmin123!",
    role: "ADMIN",
  },
  {
    name: "Demo Candidate",
    email: "demo.candidate@example.com",
    password: "DemoCandidate123!",
    role: "USER",
  },
];

async function seedDemoUsers() {
  const values = await Promise.all(
    demoUsers.map(async ({ password, ...user }) => ({
      ...user,
      passwordHash: await hashPassword(password),
    })),
  );

  for (const user of values) {
    await db
      .insert(users)
      .values(user)
      .onConflictDoUpdate({
        target: users.email,
        set: {
          name: user.name,
          passwordHash: user.passwordHash,
          role: user.role,
        },
      });
  }

  console.log(`Created or reset ${values.length} demo accounts.`);
  process.exit(0);
}

seedDemoUsers().catch((error) => {
  console.error("Unable to seed demo accounts:", error);
  process.exit(1);
});
