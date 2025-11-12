import logging

import boto3
import botocore.exceptions as boto_exceptions

import errors

BUCKET = "passthru-image-store"

class BucketService:

    logger = logging.getLogger(__name__)

    def __init__(self, s3_client: boto3.client):
        """
        Service to interact with an external storage bucket
        
        :param boto: AWS SDK boto3 python library
        """
        self.s3_client = s3_client
    
    def upload_file(self, filepath: str, object_name: str):
        """
        Upload a file to an external storage bucket

        :param filepath: The filepath of the file to upload
        :param object_name: The name to store the file as in the bucket
        """
        try:
            self.s3_client.upload_file(filepath, BUCKET, object_name)
        except boto_exceptions.ClientError:
            raise errors.BucketUploadError(filepath, BUCKET, object_name)