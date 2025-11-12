import os.path
import subprocess

import errors

# The ratio of the width to the height of the font when spelling out
# 'passthru.ai' in Comfortaa Bold
PASSTHRU_AI_WATERMARK_RATIO = 680/128

LIGHT_WATERMARK_COLOR_SCHEME = "rgba(255,255,255,0.65)"
DARK_WATERMARK_COLOR_SCHEME = "rgba(0,0,0,0.4)"

WATERMARK_BRIGHTNESS_THRESHOLD = 0.6
FONT_INSTALLATION_PATH = "/Users/vsubbiah/Library/Fonts/comfortaa.bold.ttf"

TMP_IMAGE_STORE="/Users/vsubbiah/Developer/GitHub/passthru/watermark/tmp"

class ImageMagickUtils:

    def __init__(
        self,
        font_installation_path: str,
        subprocess: subprocess,
        tmp_write_dir: str,
    ):
        """
        ImageMagick utilities for image manipulation

        NOTE: This will only work if imagemagick is installed
        in the underlying environment

        :param font_installation_path: the filepath to the font
        installation on the filesystem
        :param subprocess: the Python built-in subprocess module
        :param tmp_write_dir: the path to the directory to
        write any temporary files to
        """
        self.font_installation_path = font_installation_path
        self.subprocess = subprocess
        self.tmp_write_dir = tmp_write_dir

    def watermark_image(self, filepath: str, watermark_height_percentage: int) -> str:
        """
        Watermark an image

        :param filename: the name of the file to watermark
        :param watermark_height_percentage: the percentage proportion of the
        height of the watermark to the height
        :return: the filepath of the watermarked image
        """
        image_prefix = os.path.basename(filepath).split('.')[0]
        watermark_area_cropped_image =  os.path.normpath(f"{self.tmp_write_dir}/{image_prefix}-watermark-section.png")
        watermarked_image = os.path.normpath(f"{self.tmp_write_dir}/{image_prefix}-watermarked.jpg")

        find_image_dimensions_handler_result = subprocess.run(
            [
                'identify',
                '-format',
                '%wx%h',
                filepath,
            ],
            capture_output=True, text=True
        )

        image_dimensions = (
            find_image_dimensions_handler_result.stdout.split('x')
        )

        if len(image_dimensions) != 2:
            raise errors.ImageMagickError(
                f"""Unable to extract image dimensions from the following:\n
ImageMagickOutput: {find_image_dimensions_handler_result.stdout}\n
ImageDims: {str(image_dimensions)}
""")

        image_width = int(image_dimensions[0])
        image_height = int(image_dimensions[1])
        watermark_height = image_height // watermark_height_percentage

        # Note: This calculation can be split out into a separate module
        # using fonttools if custom font and text is needed to be watermarked
        watermark_width = int((PASSTHRU_AI_WATERMARK_RATIO) * watermark_height)

        # Crop watermark area on original image
        subprocess.run(
            [
                'magick',
                filepath,
                '-crop',
                f"{watermark_width+64}x{watermark_height+32}+{image_width - (watermark_width + 64)}+{image_height - (watermark_height + 32)}",
                watermark_area_cropped_image, 
            ]
        )

        # Calculate grayscale brightness on original image
        watermark_area_brightness_result = subprocess.run(
            [
                'magick',
                watermark_area_cropped_image,
                '-colorspace',
                'Gray',
                '-format',
                '%[fx:mean]',
                'info:'
            ], capture_output=True, text=True
        )
        watermark_area_brightness = float(watermark_area_brightness_result.stdout)

        # Watermark image
        colorscheme = LIGHT_WATERMARK_COLOR_SCHEME if (
            watermark_area_brightness < WATERMARK_BRIGHTNESS_THRESHOLD ) else (
                DARK_WATERMARK_COLOR_SCHEME
            )
        subprocess.run(
            [
                'magick',
                filepath,
                '-font',
                self.font_installation_path,
                '-pointsize',
                f'{str(watermark_height)}',
                '-fill',
                f'{colorscheme}',
                '-gravity',
                'SouthEast',
                '-annotate',
                '+64+32',
                'passthru.ai',
                watermarked_image,
            ]
        )

        subprocess.run(
            [
                'rm',
                watermark_area_cropped_image,
            ]
        )

        return watermarked_image