import os
import typing

class CleanupService:

    def __init__(self, os: os):
        """
        Service to cleanup files from storage 
        
        :param os: the Python built-in os module
        """
        self.os = os

    def cleanup(self, filepaths: typing.List[str]):
        """
        Cleanup files

        NOTE: Does not cleanup directories

        :param filepaths: the filepaths of files to clean up
        """
        for filepath in filepaths:
            normalized_filepath = os.path.normpath(filepath)
            if os.path.exists(normalized_filepath):
                os.remove(normalized_filepath)