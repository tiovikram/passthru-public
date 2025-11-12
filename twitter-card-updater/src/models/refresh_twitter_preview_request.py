import pydantic

class RefreshTwitterPreviewRequest(pydantic.BaseModel):
    url: str 
