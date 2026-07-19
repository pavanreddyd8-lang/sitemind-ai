from typing import Dict


class ConstructionIntelligence:

    def analyze(self, yolo_summary: Dict):

        counts = yolo_summary.get("counts", {})

        workers = counts.get("person", 0)

        intelligence = {

            "worker_count": workers,

            "helmet_count": counts.get("helmet", 0),

            "vest_count": counts.get("safety vest", 0),

            "truck_count": counts.get("truck", 0),

            "excavator_count": counts.get("excavator", 0),

            "crane_count": counts.get("crane", 0),

            "forklift_count": counts.get("forklift", 0)

        }

        intelligence["heavy_equipment"] = (

            intelligence["truck_count"] +

            intelligence["excavator_count"] +

            intelligence["crane_count"] +

            intelligence["forklift_count"]

        ) > 0

        if workers > 0:

            intelligence["helmet_compliance"] = round(

                intelligence["helmet_count"] / workers * 100,

                1

            )

        else:

            intelligence["helmet_compliance"] = None

        print()

        print("========== CONSTRUCTION INTELLIGENCE ==========")

        print(intelligence)

        print()

        return intelligence