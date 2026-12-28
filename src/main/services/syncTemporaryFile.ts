import { open } from 'node:fs/promises';
import type { FileHandle } from 'node:fs/promises';

export type SyncableFileHandle = Pick<FileHandle, 'sync' | 'close'>;
export type WritableFileOpener = (
  filePath: string,
  flags: 'r+',
) => Promise<SyncableFileHandle>;

/** Flushes an existing temporary file using a writable handle on Windows. */
export async function syncTemporaryFile(
  filePath: string,
  openFile: WritableFileOpener = open,
): Promise<void> {
  const handle = await openFile(filePath, 'r+');
  try {
    await handle.sync();
  } finally {
    await handle.close();
  }
}
