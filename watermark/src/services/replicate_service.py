import http.client
import os
import requests
import uuid

import errors

REPLICATE_IMAGE_FILE_ENCODING = ".jpg"

class ReplicateService:
    
    def __init__(self, requests: requests, tmp_write_dir: str, uuid: uuid):
        """

        :param requests: the Python requests module
        :param uuid: the Python built-in uuid module
        """
        self.requests = requests
        self.tmp_write_dir = tmp_write_dir
        self.uuid = uuid

    def retrieve_and_store_image(self, url: str) -> str:
        """Retrieve and store an image from Replicate

        :param url: The Replicate URL to retrieve the image from
        :raises errors.ReplicateError: An error was encountered while
        retrieveing the image from Replicate
        :return: the path to the image stored locally
        """
        # Get image from URL
        response = self.requests.get(url)

        if response.status_code != http.client.OK:
            raise errors.ReplicateError(response.text)

        filepath = os.path.normpath(
            f"{self.tmp_write_dir}/{uuid.uuid4()}{REPLICATE_IMAGE_FILE_ENCODING}"
        )

        with open(f"{filepath}", 'wb') as f:
            f.write(response.content)

        return filepath