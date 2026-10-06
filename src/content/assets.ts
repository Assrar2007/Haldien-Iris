export interface AssetOverride {
  id: string;
  path: string;
  width: number;
  height: number;
  alt: string;
}

// Procedural SVG art is used by default under D-17. Override manifest is empty by default.
export const ASSET_OVERRIDES: Record<string, AssetOverride> = {};
