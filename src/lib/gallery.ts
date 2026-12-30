import fs from "node:fs";
import path from "node:path";

export type GalleryMediaType = "image" | "video";

export interface GalleryItem {
  id: string;
  src: string;
  filename: string;
  relativePath: string;
  title: string;
  type: GalleryMediaType;
  mimeType: string;
  width?: number;
  height?: number;
}

const IMAGE_MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

const VIDEO_MIME_TYPES: Record<string, string> = {
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

const NATURAL_COLLATOR = new Intl.Collator(undefined, {
  numeric: true,
  sensitivity: "base",
});

function formatTitleFromFilename(filename: string): string {
  const base = path.parse(filename).name;
  const cleaned = base.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();

  if (!cleaned) return "Journey moment";
  if (/^\d+$/.test(cleaned)) return `Moment ${cleaned.padStart(2, "0")}`;

  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

function encodeRelativeUrl(relativePosixPath: string): string {
  const encodedSegments = relativePosixPath
    .split("/")
    .map((segment) => encodeURIComponent(segment));
  return `/gallery/${encodedSegments.join("/")}`;
}

function readExifOrientation(buffer: Buffer, offset: number, length: number): number {
  if (length < 14) return 1;
  // Verify "Exif\0\0"
  if (
    buffer[offset] !== 0x45 ||
    buffer[offset + 1] !== 0x78 ||
    buffer[offset + 2] !== 0x69 ||
    buffer[offset + 3] !== 0x66 ||
    buffer[offset + 4] !== 0x00 ||
    buffer[offset + 5] !== 0x00
  ) {
    return 1;
  }

  const tiffOffset = offset + 6;
  const byteOrder = buffer.toString("ascii", tiffOffset, tiffOffset + 2);
  const isLE = byteOrder === "II";
  if (!isLE && byteOrder !== "MM") return 1;

  const readU16 = (pos: number) =>
    isLE ? buffer.readUInt16LE(pos) : buffer.readUInt16BE(pos);
  const readU32 = (pos: number) =>
    isLE ? buffer.readUInt32LE(pos) : buffer.readUInt32BE(pos);

  if (tiffOffset + 8 > offset + length) return 1;
  const ifdOffset = readU32(tiffOffset + 4);
  const dirStart = tiffOffset + ifdOffset;
  if (dirStart + 2 > offset + length) return 1;

  const entryCount = readU16(dirStart);
  for (let i = 0; i < entryCount; i += 1) {
    const entryOffset = dirStart + 2 + i * 12;
    if (entryOffset + 12 > offset + length) break;
    const tag = readU16(entryOffset);
    if (tag === 0x0112) {
      return readU16(entryOffset + 8);
    }
  }

  return 1;
}

function getJpegDimensions(
  buffer: Buffer
): { width: number; height: number } | undefined {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    return undefined;
  }

  let offset = 2;
  let orientation = 1;

  while (offset + 4 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }

    const marker = buffer[offset + 1];
    if (marker === 0xff) {
      offset += 1;
      continue;
    }

    // Standalone markers without length
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }

    const segmentLength = buffer.readUInt16BE(offset + 2);
    if (segmentLength < 2 || offset + 2 + segmentLength > buffer.length) {
      break;
    }

    // APP1 EXIF marker
    if (marker === 0xe1) {
      orientation = readExifOrientation(buffer, offset + 4, segmentLength - 2);
    }

    // Start Of Frame markers (baseline, progressive, etc.)
    const isSof =
      marker === 0xc0 ||
      marker === 0xc1 ||
      marker === 0xc2 ||
      marker === 0xc3 ||
      marker === 0xc5 ||
      marker === 0xc6 ||
      marker === 0xc7 ||
      marker === 0xc9 ||
      marker === 0xca ||
      marker === 0xcb ||
      marker === 0xcd ||
      marker === 0xce ||
      marker === 0xcf;

    if (isSof && offset + 9 <= buffer.length) {
      const height = buffer.readUInt16BE(offset + 5);
      const width = buffer.readUInt16BE(offset + 7);
      if (width > 0 && height > 0) {
        if (orientation >= 5 && orientation <= 8) {
          return { width: height, height: width };
        }
        return { width, height };
      }
      return undefined;
    }

    offset += 2 + segmentLength;
  }

  return undefined;
}

function getPngDimensions(
  buffer: Buffer
): { width: number; height: number } | undefined {
  if (
    buffer.length < 24 ||
    buffer[0] !== 0x89 ||
    buffer[1] !== 0x50 ||
    buffer[2] !== 0x4e ||
    buffer[3] !== 0x47
  ) {
    return undefined;
  }

  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  return width > 0 && height > 0 ? { width, height } : undefined;
}

function getGifDimensions(
  buffer: Buffer
): { width: number; height: number } | undefined {
  if (buffer.length < 10) return undefined;
  const sig = buffer.toString("ascii", 0, 6);
  if (sig !== "GIF87a" && sig !== "GIF89a") return undefined;

  const width = buffer.readUInt16LE(6);
  const height = buffer.readUInt16LE(8);
  return width > 0 && height > 0 ? { width, height } : undefined;
}

function getWebpDimensions(
  buffer: Buffer
): { width: number; height: number } | undefined {
  if (buffer.length < 30) return undefined;
  if (
    buffer.toString("ascii", 0, 4) !== "RIFF" ||
    buffer.toString("ascii", 8, 12) !== "WEBP"
  ) {
    return undefined;
  }

  const chunkType = buffer.toString("ascii", 12, 16);

  if (chunkType === "VP8X") {
    const width = 1 + buffer.readUIntLE(24, 3);
    const height = 1 + buffer.readUIntLE(27, 3);
    return width > 0 && height > 0 ? { width, height } : undefined;
  }

  if (chunkType === "VP8 " && buffer.length >= 30) {
    if (buffer[23] === 0x9d && buffer[24] === 0x01 && buffer[25] === 0x2a) {
      const width = buffer.readUInt16LE(26) & 0x3fff;
      const height = buffer.readUInt16LE(28) & 0x3fff;
      return width > 0 && height > 0 ? { width, height } : undefined;
    }
  }

  if (chunkType === "VP8L" && buffer.length >= 25 && buffer[20] === 0x2f) {
    const bits = buffer.readUInt32LE(21);
    const width = (bits & 0x3fff) + 1;
    const height = ((bits >> 14) & 0x3fff) + 1;
    return width > 0 && height > 0 ? { width, height } : undefined;
  }

  return undefined;
}

function readImageDimensions(
  filePath: string,
  ext: string
): { width: number; height: number } | undefined {
  try {
    const buffer = fs.readFileSync(filePath);
    if (ext === ".jpg" || ext === ".jpeg") return getJpegDimensions(buffer);
    if (ext === ".png") return getPngDimensions(buffer);
    if (ext === ".gif") return getGifDimensions(buffer);
    if (ext === ".webp") return getWebpDimensions(buffer);
    return undefined;
  } catch {
    return undefined;
  }
}

function walkGalleryDirectory(baseDir: string, currentDir: string): string[] {
  const entries = fs.readdirSync(currentDir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    if (entry.name.startsWith(".")) continue;

    const fullPath = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkGalleryDirectory(baseDir, fullPath));
    } else if (entry.isFile()) {
      files.push(path.relative(baseDir, fullPath));
    }
  }

  return files;
}

/**
 * Dynamically reads every supported image and video placed in the project-root
 * `gallery/` directory at build time (and on request in development).
 */
export function getGalleryItems(): GalleryItem[] {
  const galleryDir = path.join(process.cwd(), "gallery");
  if (!fs.existsSync(galleryDir)) {
    return [];
  }

  const relativeFiles = walkGalleryDirectory(galleryDir, galleryDir);
  const items: GalleryItem[] = [];

  for (const relPath of relativeFiles) {
    const ext = path.extname(relPath).toLowerCase();
    const imageMime = IMAGE_MIME_TYPES[ext];
    const videoMime = VIDEO_MIME_TYPES[ext];
    if (!imageMime && !videoMime) continue;

    const relativePosix = relPath.split(path.sep).join("/");
    const filename = path.basename(relPath);
    const fullPath = path.join(galleryDir, relPath);
    const dimensions = imageMime ? readImageDimensions(fullPath, ext) : undefined;

    items.push({
      id: relativePosix,
      src: encodeRelativeUrl(relativePosix),
      filename,
      relativePath: relativePosix,
      title: formatTitleFromFilename(filename),
      type: imageMime ? "image" : "video",
      mimeType: imageMime ?? videoMime,
      width: dimensions?.width,
      height: dimensions?.height,
    });
  }

  items.sort((a, b) => NATURAL_COLLATOR.compare(a.relativePath, b.relativePath));
  return items;
}
