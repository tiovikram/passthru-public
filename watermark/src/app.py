import http.client
import logging
import os
import requests
import subprocess
import uuid

import boto3
import dotenv
from fastapi import FastAPI
from fastapi import responses

import errors
import models
import utils
import services

app = FastAPI()
application_config = dotenv.dotenv_values(".env")

s3_client = boto3.client(
    's3',
    aws_access_key_id=application_config["AWS_ACCESS_KEY"],
    aws_secret_access_key=application_config["AWS_SECRET_ACCESS_KEY"],
)
image_magick_utils = utils.ImageMagickUtils(
    font_installation_path=application_config["FONT_INSTALLATION_PATH"],
    subprocess=subprocess,
    tmp_write_dir=application_config["TMP_WRITE_DIR"]
)
cleanup_service = services.CleanupService(os)
replicate_service = services.ReplicateService(
    requests=requests,
    tmp_write_dir=application_config["TMP_WRITE_DIR"],
    uuid=uuid,
)
watermarking_service = services.WatermarkingService(
    replicate_service,
    image_magick_utils
)
bucket_service = services.BucketService(s3_client)

logger = logging.getLogger(__name__)


@app.post("/watermark_and_save")
def watermark_and_save_replicate_image(
    watermark_replicate_image_request: models.WatermarkReplicateImageRequest,
    response: responses.Response
) -> responses.Response:
    logger.info(str(application_config))
    try:
        (original_file, watermarked_image_filepath) = watermarking_service.watermark_image(watermark_replicate_image_request.replicate_image_url)
    except (errors.ReplicateError) as e:
        logger.exception("Failed to retrieve image from Replicate")
        response.status_code = http.client.BAD_GATEWAY
        return {"errors": f"{str(e)}"}
    except (errors.ImageMagickError) as e:
        logger.exception("ImageMagick failed")
        response.status_code = http.client.INTERNAL_SERVER_ERROR
        return {"errors": f"{str(e)}"}

    original_object_name = os.path.basename(original_file)
    watermarked_object_name = os.path.basename(watermarked_image_filepath)

    try:
        bucket_service.upload_file(original_file, original_object_name)
        bucket_service.upload_file(watermarked_image_filepath, watermarked_object_name)
    except (errors.BucketUploadError) as e:
        logger.exception("Failed to upload assets to s3")
        response.status_code = http.client.INTERNAL_SERVER_ERROR
        return {"errors": f"{str(e)}"}

    try:
        cleanup_service.cleanup((original_file, watermarked_image_filepath))    
    except Exception as e:
        logger.exception("Failed to cleanup temporary files from disk")
        pass

    response.status_code = http.client.OK
    return models.WatermarkReplicateImageResponse(
        original_object_name=original_object_name,
        watermarked_object_name=watermarked_object_name,
    )