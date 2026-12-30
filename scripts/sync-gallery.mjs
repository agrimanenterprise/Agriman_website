import {
  copyFile,
  mkdir,
  readdir,
  rm,
  stat,
} from "node:fs/promises";
import path from "node:path";

const SUPPORTED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".gif",
  ".mp4",
  ".webm",
]);

const rootDir = process.cwd();
const sourceDir = path.join(rootDir, "gallery");
const targetDir = path.join(rootDir, "public", "gallery");

async function pathExists(targetPath) {
  try {
    await stat(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function collectSupportedFiles(baseDir, currentDir = baseDir) {
  const entries = await readdir(currentDir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;

    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      const nested = await collectSupportedFiles(baseDir, fullPath);
      results.push(...nested);
      continue;
    }

    if (!entry.isFile()) continue;

    const ext = path.extname(entry.name).toLowerCase();
    if (!SUPPORTED_EXTENSIONS.has(ext)) continue;

    results.push(path.relative(baseDir, fullPath));
  }

  return results;
}

async function collectExistingFiles(baseDir, currentDir = baseDir) {
  if (!(await pathExists(currentDir))) return [];

  const entries = await readdir(currentDir, { withFileTypes: true });
  const results = [];

  for (const entry of entries) {
    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      const nested = await collectExistingFiles(baseDir, fullPath);
      results.push(...nested);
    } else if (entry.isFile()) {
      results.push(path.relative(baseDir, fullPath));
    }
  }

  return results;
}

async function syncGallery() {
  if (!(await pathExists(sourceDir))) {
    await rm(targetDir, { recursive: true, force: true });
    console.log("[sync-gallery] No gallery/ directory found; skipped.");
    return;
  }

  const sourceFiles = await collectSupportedFiles(sourceDir);
  const sourceSet = new Set(sourceFiles);

  await mkdir(targetDir, { recursive: true });

  // Remove stale files no longer present in gallery/
  const existingFiles = await collectExistingFiles(targetDir);
  let removed = 0;
  for (const relPath of existingFiles) {
    if (!sourceSet.has(relPath)) {
      await rm(path.join(targetDir, relPath), { force: true });
      removed += 1;
    }
  }

  // Copy new or changed files
  let copied = 0;
  for (const relPath of sourceFiles) {
    const srcPath = path.join(sourceDir, relPath);
    const destPath = path.join(targetDir, relPath);
    const srcStat = await stat(srcPath);

    let needsCopy = true;
    try {
      const destStat = await stat(destPath);
      if (
        destStat.size === srcStat.size &&
        Math.floor(destStat.mtimeMs) >= Math.floor(srcStat.mtimeMs)
      ) {
        needsCopy = false;
      }
    } catch {
      needsCopy = true;
    }

    if (needsCopy) {
      await mkdir(path.dirname(destPath), { recursive: true });
      await copyFile(srcPath, destPath);
      copied += 1;
    }
  }

  console.log(
    `[sync-gallery] Synced ${sourceFiles.length} media file(s) (${copied} copied, ${removed} removed).`
  );
}

syncGallery().catch((error) => {
  console.error("[sync-gallery] Failed to sync gallery assets:", error);
  process.exit(1);
});
