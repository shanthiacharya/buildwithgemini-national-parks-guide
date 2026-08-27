#!/usr/bin/env python3
"""Seed script for National Parks Travel Guide Firestore collection."""

from google.cloud import firestore

PROJECT_ID = "qwiklabs-gcp-04-748b3be1100f"
COLLECTION_NAME = "park_itineraries"


def seed_database():
    db = firestore.Client(project=PROJECT_ID)
    collection_ref = db.collection(COLLECTION_NAME)

    seeded_items = [
        {
            "id": "itin-yell-01",
            "park_id": "YELL",
            "park_name": "Yellowstone National Park",
            "title": "3-Day Geyser & Wildlife Safari",
            "days": 3,
            "highlights": [
                "Old Faithful & Upper Geyser Basin",
                "Lamar Valley Bison Sunrise Search",
                "Grand Canyon of Yellowstone Rim Trail",
            ],
            "best_season": "Summer / Early Autumn",
            "difficulty_level": "Moderate",
            "creator_notes": "Spot grizzly bears and bison early morning in Lamar Valley.",
        },
        {
            "id": "itin-yose-01",
            "park_id": "YOSE",
            "park_name": "Yosemite National Park",
            "title": "2-Day Valley & Glacier Point Explorer",
            "days": 2,
            "highlights": [
                "Lower Yosemite Fall Loop",
                "Mist Trail to Vernal Fall",
                "Glacier Point Sunset Overlook",
            ],
            "best_season": "Late Spring",
            "difficulty_level": "Strenuous",
            "creator_notes": "Spring snowmelt makes the waterfalls roar in May and June.",
        },
        {
            "id": "itin-zion-01",
            "park_id": "ZION",
            "park_name": "Zion National Park",
            "title": "2-Day Red Rock Canyon & Narrows Hikes",
            "days": 2,
            "highlights": [
                "Riverside Walk & The Narrows Wading",
                "Angels Landing West Rim Trail",
                "Emerald Pools",
            ],
            "best_season": "Spring / Autumn",
            "difficulty_level": "Strenuous",
            "creator_notes": "Check river flow rate before starting The Narrows hike.",
        },
    ]

    print(f"Seeding Firestore collection '{COLLECTION_NAME}' in project '{PROJECT_ID}'...")
    for item in seeded_items:
        doc_ref = collection_ref.document(item["id"])
        doc_ref.set(item)
        print(f"  ✓ Added/Updated document: {item['id']} ({item['title']})")

    print(f"Successfully seeded {len(seeded_items)} items into Firestore.")


if __name__ == "__main__":
    seed_database()
