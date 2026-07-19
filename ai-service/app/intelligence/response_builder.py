class ResponseBuilder:

    def build(

            self,

            qwen_response,

            intelligence,

            stage,

            progress

    ):

        risks = []

        if intelligence["worker_count"] > 0:

            if intelligence["helmet_count"] == 0:

                risks.append("Missing safety helmets")

            if intelligence["vest_count"] == 0:

                risks.append("Missing safety vests")

        return {

            "stage": stage,

            "activity": qwen_response.get(

                "activity"

            ),

            "progress": progress["recommended_progress"],

            "workers": intelligence["worker_count"],

            "equipment": qwen_response.get(

                "equipment",

                []

            ),

            "materials": qwen_response.get(

                "materials",

                []

            ),

            "risks": risks,

            "next_activity": qwen_response.get(

                "next_activity"

            ),

            "summary": qwen_response.get(

                "summary"

            )

        }