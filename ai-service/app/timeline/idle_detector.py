from datetime import timedelta


class IdleDetector:

    def detect_idle_periods(
            self,
            history
    ):

        idle = []

        for i in range(1, len(history)):

            current = history[i]

            previous = history[i - 1]

            if current.stage == previous.stage:

                difference = current.timestamp - previous.timestamp

                if difference > timedelta(days=3):

                    idle.append({

                        "from": previous.timestamp,

                        "to": current.timestamp,

                        "days": difference.days

                    })

        return idle