import copy
import http.client
import logging
import time

import requests

VALIDATOR_URL = "https://cards-dev.x.com/validator/validate"

DATA_TEMPLATE = {
    "authenticity_token": "bf5ccc1a85159f8bcb291912a1130104b3d40b40",
    "platform": "Swift-12",
    "authenticity_token": "bf5ccc1a85159f8bcb291912a1130104b3d40b40",
}

HEADERS = {
    "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    "Origin": "https://cards-dev.x.com",
    "Referer": "https://cards-dev.x.com/validator?mx=2",
    "Cookie": (
        "guest_id_marketing=v1%3A173411639990754661; "
        "guest_id_ads=v1%3A173411639990754661; "
        "personalization_id=\"v1_Oi2lMUvoiOe0mXr7D9Pn5g==\"; "
        "guest_id=v1%3A173411639990754661; "
        "csrf_id=dc7720f64b0c67b7ebe139adde0f17aa; "
        "night_mode=2; "
        "kdt=9Q3JTlof8NwTZgo8QW63SUJFCxYXLUQaA4zyjxM5; "
        "twid=u%3D3136534470; "
        "ct0=381739a4281bf974c9e6e299ed3bd96ac63467ebf611d3223677693ea56f473981757a53cc9dbea63051725f3488dc70182e32f66e1ff94e3e8b6c5eeea15c7f4dc1839068a03b89c114dae0e1148e57; "
        "auth_token=3042d3da573ef11daf829bf75d7994202a82cef9"
    ),
}

class TwitterCardValidator:

    logger = logging.getLogger(__name__)

    def __init__(self, requests: requests):
        self.requests = requests

    def refresh_card(self, url: str):
        data = copy.copy(DATA_TEMPLATE)
        data["url"] = url

        """
        Response will be either 200_OK with Twitter Card body or 202_ACCEPTED
        withempty body.

        If 202_ACCEPTED, make second request and response will be 200_OK with
        Twitter Card body data.
        """
        response = requests.post(VALIDATOR_URL, headers=HEADERS, data=data)
        if (response.status_code == http.client.OK):
            return resposne.json()
        elif (response.status_code == http.client.ACCEPTED):
            time.sleep(0.1)
            response = requests.post(VALIDATOR_URL, headers=HEADERS, data=data)
            if (response.status_code != http.client.OK):
                self.logger.error(f"Expected Status 200_OK, Received Status {response.status_code}")
                self.logger.error(f"Error Response: {response.text}")
                raise Exception(f"Failed to retrieve refreshed card for url: {url}")
            return response.json()
        else:
            self.logger.error(f"Expected Status 200_OK or 202_ACCEPTED, Received Status {response.status_code}")
            self.logger.error(f"Error Response: {response.text}")
            raise Exception(f"Failed to refresh card for url: {url}")
