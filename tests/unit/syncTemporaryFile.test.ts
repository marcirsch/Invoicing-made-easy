import { describe, expect, it, vi } from 'vitest';
import type {
  SyncableFileHandle,
  WritableFileOpener,
} from '../../src/main/services/syncTemporaryFile';
import { syncTemporaryFile } from '../../src/main/services/syncTemporaryFile';

describe('syncTemporaryFile', () => {
  it('opens the temporary file writable, syncs it, and closes the handle', async () => {
    const handle: SyncableFileHandle = {
      sync: vi.fn().mockResolvedValue(undefined),
      close: vi.fn().mockResolvedValue(undefined),
    };
    const openFile: WritableFileOpener = vi
      .fn<WritableFileOpener>()
      .mockResolvedValue(handle);

    await syncTemporaryFile('invoice.tmp', openFile);

    expect(openFile).toHaveBeenCalledWith('invoice.tmp', 'r+');
    expect(handle.sync).toHaveBeenCalledOnce();
    expect(handle.close).toHaveBeenCalledOnce();
  });

  it('closes the writable handle if syncing fails', async () => {
    const failure = new Error('sync failed');
    const handle: SyncableFileHandle = {
      sync: vi.fn().mockRejectedValue(failure),
      close: vi.fn().mockResolvedValue(undefined),
    };
    const openFile: WritableFileOpener = vi
      .fn<WritableFileOpener>()
      .mockResolvedValue(handle);

    await expect(syncTemporaryFile('invoice.tmp', openFile)).rejects.toBe(
      failure,
    );
    expect(handle.close).toHaveBeenCalledOnce();
  });
});
