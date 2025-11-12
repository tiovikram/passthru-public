import base64

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from playwright.sync_api import sync_playwright

app = FastAPI()

class WebsiteRequest(BaseModel):
    url: str
    width: int
    height: int

def encode_image(image_path: str):
    with open(image_path, "rb") as f:
        encoded_image = base64.b64encode(f.read()).decode('utf-8')
        return encoded_image

@app.post("/screenshot/")
def screenshot_page(request: WebsiteRequest):
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.set_viewport_size({ "width": request.width, "height": request.height })

        try:
            page.goto(request.url)
            screenshot_path = "/app/screenshot.png"
            page.screenshot(path=screenshot_path)
            browser.close()
            encoded_image = encode_image(screenshot_path)
            return {"message": "Screenshot taken", "image": encoded_image}
        except Exception as e:
            browser.close()
            raise HTTPException(status_code=400, detail=str(e))