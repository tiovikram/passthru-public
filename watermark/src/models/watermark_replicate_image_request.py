import pydantic

class WatermarkReplicateImageRequest(pydantic.BaseModel):
    replicate_image_url: str