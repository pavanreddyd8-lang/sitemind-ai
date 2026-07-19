class StageClassifier:

    def classify(self, intelligence):

        workers = intelligence.get("worker_count", 0)

        excavators = intelligence.get("excavator_count", 0)

        cranes = intelligence.get("crane_count", 0)

        trucks = intelligence.get("truck_count", 0)

        heavy_equipment = intelligence.get("heavy_equipment", False)

        # ---------------------------------
        # Rule 1
        # ---------------------------------

        if excavators > 0:

            return "Excavation"

        # ---------------------------------
        # Rule 2
        # ---------------------------------

        if cranes > 0:

            return "Superstructure"

        # ---------------------------------
        # Rule 3
        # ---------------------------------

        if trucks > 0 and workers > 0:

            return "Foundation"

        # ---------------------------------
        # Rule 4
        # ---------------------------------

        if workers >= 2 and not heavy_equipment:

            return "Masonry"

        # ---------------------------------
        # Rule 5
        # ---------------------------------

        if workers > 0:

            return "Construction"

        return "Unknown"