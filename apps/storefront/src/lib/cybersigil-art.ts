export type CybersigilId =
  | "thorn-wings"
  | "void-spire"
  | "cyber-arachnid"
  | "chrome-sigil"
  | "razor-crown"
  | "axe-crest";

export type CybersigilDesign = {
  id: CybersigilId;
  name: string;
  code: string;
  category: "BACK_PRINT" | "CHEST_SIGIL" | "SLEEVE_RUNE";
  recommendedPlacement: "FRONT CHEST" | "OVERSIZED BACK" | "SLEEVE";
};

export const CYBERSIGIL_DESIGNS: CybersigilDesign[] = [
  { id: "thorn-wings", name: "THORN WINGS // 01", code: "SIGIL_01", category: "BACK_PRINT", recommendedPlacement: "OVERSIZED BACK" },
  { id: "void-spire", name: "VOID SPIRE // 02", code: "SIGIL_02", category: "BACK_PRINT", recommendedPlacement: "OVERSIZED BACK" },
  { id: "cyber-arachnid", name: "CYBER ARACHNID // 03", code: "SIGIL_03", category: "CHEST_SIGIL", recommendedPlacement: "FRONT CHEST" },
  { id: "chrome-sigil", name: "LIQUID CHROME // 04", code: "SIGIL_04", category: "BACK_PRINT", recommendedPlacement: "OVERSIZED BACK" },
  { id: "razor-crown", name: "RAZOR CROWN // 05", code: "SIGIL_05", category: "CHEST_SIGIL", recommendedPlacement: "FRONT CHEST" },
  { id: "axe-crest", name: "THREADAXE CREST // 06", code: "SIGIL_06", category: "SLEEVE_RUNE", recommendedPlacement: "SLEEVE" },
];
