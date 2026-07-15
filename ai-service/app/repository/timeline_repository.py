import sqlite3
import json
from pathlib import Path

DB_PATH = Path("sitemind.db")


class TimelineRepository:

    def __init__(self):
        self.connection = sqlite3.connect(
            DB_PATH,
            check_same_thread=False
        )

        self.connection.execute("""

        CREATE TABLE IF NOT EXISTS timeline_events(

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            project_id INTEGER,

            stage TEXT,

            activity TEXT,

            progress INTEGER,

            workers INTEGER,

            equipment TEXT,

            materials TEXT,

            risks TEXT,

            summary TEXT,

            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

        )

        """)
        self.connection.commit()

    def save(self, event):

        self.connection.execute("""

        INSERT INTO timeline_events(

            project_id,

            stage,

            activity,

            progress,

            workers,

            equipment,

            materials,

            risks,

            summary

        )

        VALUES(?,?,?,?,?,?,?,?,?)

        """, (

            event.project_id,

            event.stage,

            event.activity,

            event.progress,

            event.workers,

            json.dumps(event.equipment),

            json.dumps(event.materials),

            json.dumps(event.risks),

            event.summary

        ))

        self.connection.commit()

    def find_all(self):

        cursor = self.connection.execute("""

        SELECT

            project_id,

            stage,

            activity,

            progress,

            workers,

            equipment,

            materials,

            risks,

            summary,

            created_at

        FROM timeline_events

        ORDER BY created_at

        """)

        rows = cursor.fetchall()

        result = []

        for row in rows:

            result.append({

                "project_id": row[0],

                "stage": row[1],

                "activity": row[2],

                "progress": row[3],

                "workers": row[4],

                "equipment": json.loads(row[5]),

                "materials": json.loads(row[6]),

                "risks": json.loads(row[7]),

                "summary": row[8],

                "created_at": row[9]

            })

        return result