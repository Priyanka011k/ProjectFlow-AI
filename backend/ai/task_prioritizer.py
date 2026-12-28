
import os
import json
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=api_key) if api_key else None


def generate_fallback_priorities(tasks):
    prioritized_tasks = []

    # Exclude completed tasks
    unfinished_tasks = [
        task for task in tasks
        if str(task.status).strip().lower() != "done"
    ]

    for task in unfinished_tasks:
        status = str(task.status).strip().lower()
        current_priority = str(task.priority).strip().lower()

        # Determine recommended priority
        if current_priority == "high":
            recommended_priority = "High"
        elif status in ["in progress", "in-progress"]:
            recommended_priority = "Medium"
        elif current_priority == "medium":
            recommended_priority = "Medium"
        else:
            recommended_priority = "Low"

        # Generate reason
        if recommended_priority == "High":
            reason = "High-priority unfinished work should be completed first."
        elif recommended_priority == "Medium":
            reason = "Task is important but does not require immediate attention."
        else:
            reason = "Task can be handled after higher-priority work."

        prioritized_tasks.append({
            "task_id": task.id,
            "task_name": task.name,
            "recommended_priority": recommended_priority,
            "reason": reason,
        })

    # Sort by priority
    priority_order = {
        "High": 0,
        "Medium": 1,
        "Low": 2,
    }

    prioritized_tasks.sort(
        key=lambda task: priority_order.get(
            task["recommended_priority"], 3
        )
    )

    return {"prioritized_tasks": prioritized_tasks}


def prioritize_tasks(tasks):

    # Exclude completed tasks
    unfinished_tasks = [
        task for task in tasks
        if str(task.status).strip().lower() != "done"
    ]

    if not unfinished_tasks:
        return {"prioritized_tasks": []}

    task_data = []

    for task in unfinished_tasks:
        task_data.append({
            "id": task.id,
            "name": task.name,
            "description": task.description,
            "status": task.status,
            "priority": task.priority,
        })

    prompt = f"""
You are an expert AI project management assistant.

Analyze the following unfinished project tasks.

TASKS:
{task_data}

For every task, provide:
- task_id
- task_name
- recommended_priority
- reason

Use only these priority values:
High, Medium, Low

Return exactly this JSON structure:

{{
    "prioritized_tasks": [
        {{
            "task_id": 1,
            "task_name": "Create user authentication",
            "recommended_priority": "High",
            "reason": "Important unfinished work."
        }}
    ]
}}

Rules:
- Consider task status, existing priority, dependencies,
  and overall project importance.
- High priority tasks should generally be completed first.
- Do not include completed tasks.
- Keep reasons concise.
- Return only valid JSON.
"""

    try:
        if client is None:
            raise ValueError("OpenAI API key is not configured.")

        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {
                    "role": "system",
                    "content": "You are an expert AI project management assistant.",
                },
                {
                    "role": "user",
                    "content": prompt,
                },
            ],
            temperature=0.2,
        )

        content = response.choices[0].message.content

        if not content:
            raise ValueError("AI returned an empty response.")

        result = json.loads(content)

        # Get actual task names from the database
        task_names = {
            task.id: task.name
            for task in unfinished_tasks
        }

        valid_task_ids = set(task_names.keys())

        # Validate tasks and attach actual task names
        result["prioritized_tasks"] = [
            {
                "task_id": item["task_id"],
                "task_name": task_names[item["task_id"]],
                "recommended_priority": item["recommended_priority"],
                "reason": item["reason"],
            }
            for item in result.get("prioritized_tasks", [])
            if item.get("task_id") in valid_task_ids
            and item.get("recommended_priority") in ["High", "Medium", "Low"]
        ]

        return result

    except Exception as e:
        print(f"OpenAI task prioritization unavailable: {e}")

        return generate_fallback_priorities(unfinished_tasks)
