export const maintenanceData = {
    stats: {
        openRequests: 20,
        inProgress: 5,
        submitted: 5,
        resolved: 10
    },
    "maintenanceRequests": [
        {
            "id": "1",
            "title": "Silver Birch Villa",
            "status": "In Progress",
            "category": "Plumbing",
            "description": "Water dripping from under the kitchen sink. Getting worse daily.",
            "images": [
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png")
            ],
            "submittedDate": "Jan 15, 2025",
            "managerUpdate": "Plumber scheduled for tomorrow 2PM"
        },
        {
            "id": "2",
            "title": "Silver Birch Villa",
            "status": "Submitted",
            "category": "Plumbing",
            "description": "Water dripping from under the kitchen sink. Getting worse daily.",
            "images": [
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png")
            ],
            "submittedDate": "Jan 15, 2025",
            "managerUpdate": "Plumber scheduled for tomorrow 2PM"
        },
        {
            "id": "3",
            "title": "Silver Birch Villa",
            "status": "Completed",
            "category": "Plumbing",
            "description": "Water dripping from under the kitchen sink. Getting worse daily.",
            "images": [
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png")
            ],
            "submittedDate": "Jan 15, 2025",
            "managerUpdate": "Plumber scheduled for tomorrow 2PM"
        },
        {
            "id": "4",
            "title": "Oak Ridge Apartment",
            "status": "In Progress",
            "category": "Electrical",
            "description": "Power outlet not working in the living room. Need urgent repair.",
            "images": [
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png")
            ],
            submittedDate: "Jan 12, 2025",
            "managerUpdate": "Electrician will visit on Jan 17, 2025"
        },
        {
            "id": "5",
            "title": "Maple Heights Villa",
            "status": "Pending",
            "category": "HVAC",
            "description": "Air conditioning unit making loud noises. Not cooling properly.",
            "images": [
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png")
            ],
            "submittedDate": "Jan 10, 2025"
        },
        {
            "id": "6",
            "title": "Pine Valley Condo",
            "status": "Completed",
            "category": "General Maintenance",
            "description": "Kitchen cabinet door handle broken. Needs replacement.",
            "images": [
                require("@/assets/images/dummy/dripping-water.png")
            ],
            "submittedDate": "Jan 8, 2025",
            "managerUpdate": "Handle replaced successfully. Work completed."
        },
        {
            "id": "7",
            "title": "Cedar Park House",
            "status": "In Progress",
            "category": "Plumbing",
            "description": "Toilet is clogged and water level rising. Emergency repair needed.",
            "images": [
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png")
            ],
            submittedDate: "Jan 14, 2025",
            "managerUpdate": "Emergency plumber dispatched. ETA 1 hour."
        },
        {
            "id": "8",
            "title": "Willow Creek Apartment",
            "status": "Submitted",
            "category": "Electrical",
            "description": "Light switch in bedroom not working. Bulb is fine.",
            "images": [
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png")
            ],
            "submittedDate": "Jan 13, 2025"
        },
        {
            "id": "9",
            "title": "Birch Wood Villa",
            "status": "Completed",
            "category": "HVAC",
            "description": "Thermostat not responding. Temperature control issues.",
            "images": [
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png")
            ],
            submittedDate: "Jan 5, 2025",
            "managerUpdate": "Thermostat replaced. System working normally."
        },
        {
            "id": "10",
            "title": "Elm Street Condo",
            "status": "Pending",
            "category": "General Maintenance",
            "description": "Window blinds broken. Need repair or replacement.",
            "images": [
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png"),
                require("@/assets/images/dummy/dripping-water.png")
            ],
            "submittedDate": "Jan 11, 2025"
        }
    ],
    categories: [
        "All",
        "In Progress",
        "Submitted",
        "Completed"
    ]
}