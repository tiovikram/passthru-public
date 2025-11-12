interface Image {
    url: string,
    width: number,
    height: number,
    content_type: string,
};

interface Timings {
    inference: number,
};

export interface FalImageGenerationResponseData {
    images: Image[],
    timings: Timings,
    seed: number,
    has_nsfw_concepts: boolean[],
    prompt: string,
};

export interface FalImageGenerationResponse {
    requestId: string,
    data: FalImageGenerationResponseData,
}