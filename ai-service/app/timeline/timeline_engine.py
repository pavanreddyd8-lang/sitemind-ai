from app.timeline.progress_tracker import ProgressTracker
from app.timeline.idle_detector import IdleDetector


class TimelineEngine:

    def __init__(self):

        self.progress_tracker = ProgressTracker()

        self.idle_detector = IdleDetector()

    def analyze(
            self,
            history
    ):

        return {

            "progress": self.progress_tracker.calculate_progress(history),

            "idle_periods": self.idle_detector.detect_idle_periods(history)

        }