import { PATHS } from "./site";

/** One-time messages that the next page shows (hooks/use-notice.ts). */
export type Notice = "saved" | "changed" | "limit" | "restored" | "restoredTold" | "sent";
export const withNotice = (path: string, notice: Notice) => `${path}?done=${notice}`;
/** Names the project, so that the dashboard can offer to restore it. */
export const withDeleted = (projectId: string) => `${PATHS.dashboard}?deleted=${projectId}`;
/** Names the request, so that the message can say its title. */
export const withIncluded = (projectId: string, requestId: string) => `${PATHS.project(projectId)}?included=${requestId}`;
