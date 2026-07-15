class ProgressTracker:

    def calculate_progress(
            self,
            history
    ):

        if not history:
            return 0

        return history[-1].progress