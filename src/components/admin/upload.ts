import { createStaffUpload } from "@/lib/admin/uploads";

/** Sends a file straight to storage with a one-time link and returns its path. */
export async function uploadFile(file: File, folder: string, onProgress?: (percent: number) => void): Promise<{ path?: string; error?: string }> {
  const ticket = await createStaffUpload(folder, file.type, file.size);
  if (!ticket.url || !ticket.path) return { error: ticket.error ?? "The upload could not be started." };
  const ok = await new Promise<boolean>((resolve) => {
    const request = new XMLHttpRequest();
    request.open("PUT", ticket.url!);
    request.setRequestHeader("content-type", file.type);
    request.upload.onprogress = (e) => { if (e.lengthComputable) onProgress?.(Math.round((e.loaded / e.total) * 100)); };
    request.onload = () => resolve(request.status >= 200 && request.status < 300);
    request.onerror = () => resolve(false);
    request.send(file);
  });
  return ok ? { path: ticket.path } : { error: "The upload stopped. Check your connection and try again." };
}
