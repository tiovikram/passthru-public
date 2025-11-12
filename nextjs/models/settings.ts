export interface Settings {
  readonly NUM_GENERATED_IMAGES: number;
}

export class StandardSettings implements Settings {
  public readonly NUM_GENERATED_IMAGES = 4;
}

export class ProSettings implements Settings {
  public readonly NUM_GENERATED_IMAGES = 16;
}
