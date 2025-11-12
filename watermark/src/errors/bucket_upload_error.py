class BucketUploadError(Exception):

    def __init__(self, bucket_name: str, filepath: str, object_name: str):
        """
        An error occurred while uploading to the storage bucket

        :param bucket_name: The name of the bucket to upload to
        :param filepath: The filepath of the image being uploaded
        :param object_name: The name of the object as stored in the bucket
        """
        super().__init__(f"Failed to upload file {filepath} to {bucket_name} as {object_name}")