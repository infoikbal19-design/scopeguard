import type { SceneName } from "@/components/art";

/** Where `npm run pictures` saves the drawings. */
export const PICTURES = "public/pictures";
export const pictureName = (scene: SceneName, on: "brand" | "blush") => `${scene}-${on}`;
/** Emails need the whole address. */
export const pictureUrl = (site: string, name: string) => `${site}/pictures/${name}.png`;
