import pydantic

class WatermarkReplicateImageResponse(pydantic.BaseModel):
    original_object_name: str
    watermarked_object_name: str