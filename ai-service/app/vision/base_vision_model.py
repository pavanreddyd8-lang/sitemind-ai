from abc import ABC, abstractmethod


class BaseVisionModel(ABC):

    @abstractmethod
    def analyze(self, image_path: str):
        pass