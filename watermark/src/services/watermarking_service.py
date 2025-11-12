import utils

from services.replicate_service import ReplicateService

WATERMARK_HEIGHT_PERCENTAGE = 10

class WatermarkingService:

    def __init__(self, replicate_service: ReplicateService, image_magick_utils: utils.ImageMagickUtils):
        """
        Watermark images

        :param replicate_service: an instance of services.ReplicateService
        :param image_magick_utils: an instance of utils.ImageMagickUtils
        """
        self.replicate_service = replicate_service
        self.image_magick_utils = image_magick_utils

    def watermark_image(self, image_url: str) -> tuple[str, str]:
        """
        Watermark the image at the specified filepath

        :param image_url: The URL of the image to watermark
        :return: The filepath of the original and watermarked image on the
        local filesystem
        """
        filepath = self.replicate_service.retrieve_and_store_image(image_url)
        watermarked_image = self.image_magick_utils.watermark_image(filepath, WATERMARK_HEIGHT_PERCENTAGE)
        return (filepath, watermarked_image)