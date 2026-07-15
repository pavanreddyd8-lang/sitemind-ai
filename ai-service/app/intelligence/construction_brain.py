from app.knowledge.construction_indicators import STAGE_INDICATORS
from app.knowledge.construction_ontology import CONSTRUCTION_STAGES


class ConstructionBrain:


    def infer_stage(
            self,
            detected_objects,
            scene_description
    ):
        print("Scene Description:", scene_description)
        print("Detected Objects:", detected_objects)

        scene = scene_description.lower()

        object_names = []

        for obj in detected_objects:
            object_names.append(obj["name"].lower())



        best_stage = "Unknown"

        best_score = 0

        for stage, indicator in STAGE_INDICATORS.items():

            score = 0

            print(f"\nChecking Stage: {stage}")

            for keyword in indicator["keywords"]:

                if keyword.lower() in scene:
                    print(f"Matched keyword: {keyword}")
                    score += 2

            for obj in indicator["objects"]:

                if obj.lower() in object_names:
                    print(f"Matched object: {obj}")
                    score += 1

            print(f"Score: {score}")

            if score > best_score:
                best_stage = stage
                best_score = score

        print("Best Stage:", best_stage)

    def next_stage(self, current_stage):

        for stage in CONSTRUCTION_STAGES:

            if stage["name"] == current_stage:
                return stage["next"]

        return "Unknown"