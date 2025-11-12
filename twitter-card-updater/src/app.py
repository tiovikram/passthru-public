import http.client
import logging

import requests
from fastapi import FastAPI
from fastapi import responses

import models
import utils

app = FastAPI()

twitter_card_validator = utils.TwitterCardValidator(requests)

logger = logging.getLogger(__name__)

@app.post("/refresh_twitter_preview")
def refresh_twitter_preview(refresh_twitter_preview_request: models.RefreshTwitterPreviewRequest, response: responses.Response) -> responses.Response:
    if not refresh_twitter_preview_request.url:
        response.status_code = http.client.BAD_REQUEST
        return {"errors": "No URL provided"}
    try:
        refreshed_twitter_card_data = twitter_card_validator.refresh_card(refresh_twitter_preview_request.url)
        response.status_code = http.client.OK
        return refreshed_twitter_card_data
    except Exception as e:
        response.status_code = http.client.INTERNAL_SERVER_ERROR
        return {"errors": f"Failed to refresh preview for URL: f{refresh_twitter_preview_request.url}"}
