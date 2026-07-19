class ProgressEngine:

    STAGE_PROGRESS = {

        "Site Preparation": (0, 5),

        "Excavation": (5, 10),

        "Foundation": (10, 20),

        "Footings": (15, 25),

        "Columns": (20, 35),

        "Beams": (30, 40),

        "Slab": (40, 50),

        "Superstructure": (50, 65),

        "Masonry": (60, 75),

        "Roofing": (75, 82),

        "Electrical": (82, 88),

        "Plumbing": (82, 88),

        "Plastering": (88, 92),

        "Flooring": (92, 95),

        "Painting": (95, 98),

        "Finishing": (98, 100),

        "Completed": (100, 100)

    }

    def estimate(self, stage):

        minimum, maximum = self.STAGE_PROGRESS.get(

            stage,

            (0, 100)

        )

        return {

            "minimum_progress": minimum,

            "maximum_progress": maximum,

            "recommended_progress": round(

                (minimum + maximum) / 2

            )

        }