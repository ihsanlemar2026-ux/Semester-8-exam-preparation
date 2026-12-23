import { continueRender, delayRender, staticFile } from "remotion";

export const FONTS = {
  title: "BahijZar",
  lyric: "BahijNazanin",
  credit: "BahijMitra",
} as const;

const FONT_FILES = [
  { family: "BahijZar", file: "fonts/BahijZar-Bold.ttf", weight: "700" },
  { family: "BahijNazanin", file: "fonts/BahijNazanin-Bold.ttf", weight: "700" },
  { family: "BahijNazanin", file: "fonts/BahijNazanin-Regular.ttf", weight: "400" },
  { family: "BahijMitra", file: "fonts/BahijMitra-Bold.ttf", weight: "700" },
];

let loadPromise: Promise<void> | null = null;

export function ensureFontsLoaded(): void {
  if (typeof document === "undefined" || loadPromise) {
    return;
  }
  const handle = delayRender("Loading Bahij Pashto fonts");
  loadPromise = Promise.all(
    FONT_FILES.map(async ({ family, file, weight }) => {
      const face = new FontFace(family, `url(${staticFile(file)}) format('truetype')`, {
        weight,
        style: "normal",
      });
      const loaded = await face.load();
      document.fonts.add(loaded);
    })
  )
    .then(() => {
      continueRender(handle);
    })
    .catch((err) => {
      console.error("Font load error:", err);
      continueRender(handle);
    });
}
