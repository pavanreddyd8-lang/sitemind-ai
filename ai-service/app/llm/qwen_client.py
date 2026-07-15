import ollama


class QwenClient:

    def analyze_image(self, image_path, prompt):

        response = ollama.chat(

            model="qwen2.5vl:7b",

            messages=[

                {

                    "role": "user",

                    "content": prompt,

                    "images": [image_path]

                }

            ]

        )

        return response["message"]["content"]