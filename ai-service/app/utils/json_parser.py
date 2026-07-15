import json
import re


def parse_llm_json(response: str):

    try:
        return json.loads(response)

    except Exception:

        match = re.search(r"```json(.*?)```", response, re.DOTALL)

        if match:
            return json.loads(match.group(1))

        match = re.search(r"\{.*\}", response, re.DOTALL)

        if match:
            return json.loads(match.group())

        raise Exception("Unable to parse LLM response")