import { backendApi } from '@/lib/backendApi';
import { uploadToPresignedUrl } from '@/lib/http';

const COVER_CACHE_KEY = 'merp_course_covers_v1';

const SAFE_DATA_IMAGE_RE = /^data:image\/(png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/i;

/** Validates image URLs against safe schemes (https, http, blob, relative /, or raster data URI). */
export function safeImageSrc(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  if (SAFE_DATA_IMAGE_RE.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'blob:') {
      return parsed.href;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function getCachedCourseCover(courseId: string): string | null {
  try {
    const raw = localStorage.getItem(COVER_CACHE_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, string>;
    return safeImageSrc(map[courseId]) ?? null;
  } catch {
    return null;
  }
}

export function setCachedCourseCover(courseId: string, url: string): void {
  try {
    const raw = localStorage.getItem(COVER_CACHE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    map[courseId] = url;
    localStorage.setItem(COVER_CACHE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export async function uploadCourseCoverImage(
  courseId: string,
  file: File,
  onProgress?: (pct: number) => void,
): Promise<string> {
  const isImage = file.type.startsWith('image/') || /\.(png|jpe?g|webp|gif)$/i.test(file.name);
  if (!isImage) {
    throw new Error('Please choose a valid image file (PNG, JPG, or WebP).');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('Course cover image must be 10 MB or smaller.');
  }

  const presigned = await backendApi.storageVault.presign({
    filename: file.name,
    mimeType: file.type || 'image/jpeg',
    sizeBytes: file.size,
    folderPath: '/course-covers',
  });
  await uploadToPresignedUrl(presigned.uploadUrl, file, onProgress);
  await backendApi.storageVault.confirm(presigned.storageObjectId, file.size);

  let coverUrl = '';
  try {
    const dl = await backendApi.storageVault.getDownloadUrl(presigned.storageObjectId);
    coverUrl = dl.url;
  } catch {
    coverUrl = URL.createObjectURL(file);
  }

  setCachedCourseCover(courseId, coverUrl);

  try {
    await backendApi.courses.update(courseId, { thumbnailUrl: coverUrl });
  } catch {
    // Keep cached cover URL if backend course update route is not enabled yet
  }

  return coverUrl;
}
