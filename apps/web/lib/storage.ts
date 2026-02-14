import { put } from '@vercel/blob';
import type { StorageService } from '@repo/shared';
import { getServerEnv } from '@repo/shared';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

class LocalStorageService implements StorageService {
  async put(input: { path: string; content: string }): Promise<{ publicUrl: string }> {
    const env = getServerEnv();
    const normalized = input.path.replace(/^\/+/, '');
    const outPath = path.resolve(process.cwd(), env.APP_STORAGE_LOCAL_DIR, normalized);
    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, input.content, 'base64');
    return { publicUrl: `/uploads/${normalized}` };
  }
}

class VercelBlobStorageService implements StorageService {
  async put(input: { path: string; content: string }): Promise<{ publicUrl: string }> {
    const bytes = Buffer.from(input.content, 'base64');
    const result = await put(input.path, bytes, { access: 'public', addRandomSuffix: true });
    return { publicUrl: result.url };
  }
}

export function getStorageService(): StorageService {
  const env = getServerEnv();
  if (env.APP_STORAGE_PROVIDER === 'vercel-blob') return new VercelBlobStorageService();
  return new LocalStorageService();
}

export function dataUrlToBase64(dataUrl: string): { base64: string; extension: string } {
  const match = dataUrl.match(/^data:image\/(\w+);base64,(.+)$/);
  if (!match) throw new Error('Invalid image data url');
  const extension = match[1];
  const base64 = match[2];
  if (!extension || !base64) throw new Error('Invalid image payload');
  return { extension, base64 };
}

