import { Router } from "express";
import { db } from "../db/index.js";
import { packages } from "../db/schema.js";
import { desc, eq } from "drizzle-orm";

const router = Router();

router.get("/:name@:version", async (req, res) => {
  const { name, version } = req.params;

  try {
    let pkg;

    if (version === "latest") {
      pkg = await db
        .select()
        .from(packages)
        .where(eq(packages.name, name))
        .orderBy(desc(packages.createdAt))
        .limit(1);
    } else {
      pkg = await db
        .select()
        .from(packages)
        .where(eq(packages.name, name))
        .where(eq(packages.version, version))
        .limit(1);
    }

    if (!pkg || pkg.length === 0) {
      return res.status(404).json({ error: "Package not found." });
    }

    const { source, repo, version: pkgVersion, file } = pkg[0];
    let redirectUrl = "";

    if (source === "github") {
      redirectUrl = `https://cdn.jsdelivr.net/gh/${repo}@${pkgVersion}/${file}`;
    } else {
      // Support other sources if needed, but for now we focus on GitHub per requirements
      return res.status(400).json({ error: "Unsupported source for redirection." });
    }

    res.redirect(302, redirectUrl);
  } catch (error) {
    console.error("Resolution error:", error);
    res.status(500).json({ error: "Internal server error." });
  }
});

export default router;
