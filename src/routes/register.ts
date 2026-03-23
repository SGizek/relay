import { Router } from "express";
import { z } from "zod";
import { db } from "../db/index.js";
import { packages } from "../db/schema.js";
import { and, eq } from "drizzle-orm";

const router = Router();

const registerSchema = z.object({
  name: z.string().min(1),
  version: z.string().min(1),
  source: z.enum(["github", "npm", "url"]),
  repo: z.string().min(1).regex(/^[a-zA-Z0-9-]+\/[a-zA-Z0-9-_.]+$/, "Invalid GitHub repo format (user/repo)"),
  file: z.string().min(1),
});

router.post("/register", async (req, res) => {
  try {
    const validatedData = registerSchema.parse(req.body);

    // Check for duplicate name + version
    const existing = await db
      .select()
      .from(packages)
      .where(
        and(
          eq(packages.name, validatedData.name),
          eq(packages.version, validatedData.version)
        )
      )
      .limit(1);

    if (existing.length > 0) {
      return res.status(409).json({ error: "Package version already registered." });
    }

    await db.insert(packages).values(validatedData);

    res.status(201).json({
      message: "Package registered successfully.",
      package: validatedData,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    console.error("Registration error:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

export default router;
