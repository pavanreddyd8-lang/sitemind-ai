CONSTRUCTION_STAGES = [

    {
        "id": 1,
        "name": "Site Preparation",
        "next": "Excavation",
        "expected_duration_days": 7
    },

    {
        "id": 2,
        "name": "Excavation",
        "next": "Foundation",
        "expected_duration_days": 15
    },

    {
        "id": 3,
        "name": "Foundation",
        "next": "Columns",
        "expected_duration_days": 20
    },

    {
        "id": 4,
        "name": "Columns",
        "next": "Beams",
        "expected_duration_days": 25
    },

    {
        "id": 5,
        "name": "Beams",
        "next": "Slab",
        "expected_duration_days": 10
    },

    {
        "id": 6,
        "name": "Slab",
        "next": "Brickwork",
        "expected_duration_days": 15
    },

    {
        "id": 7,
        "name": "Brickwork",
        "next": "Electrical Rough-in",
        "expected_duration_days": 25
    },

    {
        "id": 8,
        "name": "Electrical Rough-in",
        "next": "Plastering",
        "expected_duration_days": 20
    },

    {
        "id": 9,
        "name": "Plastering",
        "next": "Painting",
        "expected_duration_days": 20
    },

    {
        "id": 10,
        "name": "Painting",
        "next": "Finishing",
        "expected_duration_days": 15
    },

    {
        "id": 11,
        "name": "Finishing",
        "next": "Completed",
        "expected_duration_days": 30
    }
]