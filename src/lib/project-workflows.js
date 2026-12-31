// Each walkthrough describes the implementation at the linked evidence revision.
export const projectWorkflows = {
  "01": {
    heading: "Cross-device playback",
    source: "https://github.com/sautrikroy17/Loop-Beyond-Limits/blob/8b15be4452dfe2127d21967e128e37fc974fae3f/src/lib/supabase/playbackSync.ts",
    steps: [
      { label: "Player", sub: "Local queue edit", detail: "A user changes the track or queue. Zustand stores the new playback state." },
      { label: "Playback store", sub: "Zustand", detail: "A store subscription observes local changes and creates a sync event." },
      { label: "Realtime channel", sub: "Supabase · user topic", detail: "The event is broadcast on the current user's channel. Old subscriptions and self echoes are ignored." },
      { label: "Second device", sub: "Apply remote state", detail: "The receiving store applies a valid remote update without broadcasting an echo. Subsequent local edits still broadcast." },
    ],
  },
  "02": {
    heading: "Document to quiz",
    source: "https://github.com/sautrikroy17/Quizzify/blob/3aedc8a85484a304ae5e8bb8c30f4830d4afc6d1/src/app/forge/page.tsx",
    steps: [
      { label: "Document", sub: "PDF / PPTX / TXT", detail: "The selected document remains in the browser while the application identifies its file type." },
      { label: "Text extraction", sub: "PDF.js / JSZip", detail: "The browser extracts text, handles the Safari stream compatibility path, and sanitizes the result." },
      { label: "Generate API", sub: "Authenticated request", detail: "The Next.js endpoint receives extracted text and quiz settings, then requests structured questions from its model chain." },
      { label: "Quiz & results", sub: "React interface", detail: "The returned questions become an interactive quiz. The client checks answers and identifies weak topics." },
    ],
  },
  "03": {
    heading: "Offline write synchronization",
    source: "https://github.com/sautrikroy17/Sentinel_SIH/blob/894ad5b53466288c3b791e297c436ec86f998553/client/src/syncEngine.js",
    steps: [
      { label: "Offline action", sub: "Local write", detail: "A goal or other supported record is written locally and queued even without connectivity." },
      { label: "IndexedDB", sub: "Cache + owner queue", detail: "The mutation stores its operation ID and account owner, under a serialized queue update." },
      { label: "Sync API", sub: "Express · authenticated", detail: "On reconnect, the client submits only the signed-in account's eligible mutations to the batch endpoint." },
      { label: "Supabase", sub: "Per-item result", detail: "Successful items are acknowledged. Failed or unrelated account entries remain queued for a later attempt." },
    ],
  },
  "04": {
    heading: "Read-only database queries",
    source: "https://github.com/sautrikroy17/LegacyLens-2.O/blob/391dadc67484407d7127e1b81d8fb75e0e4f93de/src/app/api/query/route.ts",
    steps: [
      { label: "Natural language", sub: "User + schema", detail: "The interface sends a natural-language question with the chosen database schema." },
      { label: "Generate query", sub: "Next.js API + AI", detail: "The API requests a database-specific SQL SELECT or supported MongoDB operation." },
      { label: "Read-only policy", sub: "Validate before execution", detail: "The policy validates generated and execution requests. Unsupported or write operations are rejected." },
      { label: "Database results", sub: "SQLite / MySQL / MongoDB", detail: "The validated read returns results using the appropriate driver. The integration tests exercise all three databases." },
    ],
  },
};
