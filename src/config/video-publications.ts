// Sourced from the channel’s YouTube watch pages. Keyed by YouTube ID so
// replacing a film cannot silently reuse the previous upload’s date or duration.
// Only the server-rendered archive needs these fields.
export const videoPublications: Partial<
  Record<string, { uploadDate: string; duration: string }>
> = {
  "6j-AEwMGFE4": { uploadDate: "2024-06-04T03:08:10-07:00", duration: "PT6M22S" },
  "AvbnQkJQE6A": { uploadDate: "2025-12-10T10:30:11-08:00", duration: "PT14M7S" },
  "yH9cArzx4n8": { uploadDate: "2025-12-31T04:01:58-08:00", duration: "PT4M27S" },
  "wQrx2422wD8": { uploadDate: "2024-06-16T03:05:00-07:00", duration: "PT9M46S" },
  "gH-td9V9ALw": { uploadDate: "2026-11-29T04:30:08-08:00", duration: "PT8M26S" },
  "nEh50VnbfXI": { uploadDate: "2026-02-11T10:31:15-08:00", duration: "PT15M11S" },
  "bn1cIlhqL74": { uploadDate: "2025-11-19T10:30:48-08:00", duration: "PT23M22S" },
  "NfDpfAOKuHY": { uploadDate: "2024-03-29T05:30:27-07:00", duration: "PT11M42S" },
  "bgMtDKP8j3w": { uploadDate: "2026-04-05T04:30:00-07:00", duration: "PT17M15S" },
};
