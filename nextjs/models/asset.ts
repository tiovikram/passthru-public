export interface ImmutableAsset {
  assetUrl: string;
  isActive: boolean;
}

export interface MutableAsset extends ImmutableAsset {
  assetPrompt: string;
}
