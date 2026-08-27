# ruff: noqa
# Copyright 2026 Google LLC
#
# Licensed under the Apache License, Version 2.0 (the "License");
# you may not use this file except in compliance with the License.
# You may obtain a copy of the License at
#
#     https://www.apache.org/licenses/LICENSE-2.0
#
# Unless required by applicable law or agreed to in writing, software
# distributed under the License is distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
# See the License for the specific language governing permissions and
# limitations under the License.

import datetime
from typing import Optional
from zoneinfo import ZoneInfo

from google.adk.agents import Agent
from google.adk.agents.callback_context import CallbackContext
from google.adk.apps import App
from google.adk.models import Gemini
from google.adk.tools.preload_memory_tool import PreloadMemoryTool
from google.cloud import firestore
from google.genai import types


MODEL = "gemini-3.6-flash"

# Hardcoded GCP Project ID for Firestore client
FIRESTORE_PROJECT_ID = "qwiklabs-gcp-04-748b3be1100f"
ITINERARIES_COLLECTION = "park_itineraries"


def get_firestore_client() -> firestore.Client:
    """Returns a Firestore client initialized with the hardcoded GCP Project ID."""
    return firestore.Client(project=FIRESTORE_PROJECT_ID)


async def generate_memories_callback(callback_context: CallbackContext):
    """WRITE: after each turn, send the session to Vertex AI Memory Bank for extraction."""
    await callback_context.add_session_to_memory()
    return None


def get_park_info(park_name_or_code: str) -> str:
    """Provides information, location, acreage, and top highlights for a National Park.

    Args:
        park_name_or_code: The name or code of the park (e.g. Yellowstone, Yosemite, Zion, Grand Canyon, Acadia, YELL, YOSE).

    Returns:
        Overview information about the requested National Park.
    """
    name = park_name_or_code.lower()
    if "yellowstone" in name or "yell" in name:
        return (
            "Yellowstone National Park (WY, MT, ID) - 2,219,789 acres. "
            "Famous for Old Faithful geyser, Grand Prismatic Spring, geothermal features, and abundant wildlife (bison, bears, wolves)."
        )
    elif "yosemite" in name or "yose" in name:
        return (
            "Yosemite National Park (CA) - 759,620 acres. "
            "Famous for El Capitan, Half Dome, Yosemite Falls, giant sequoia groves, and scenic alpine wilderness."
        )
    elif "zion" in name or "zion" in name:
        return (
            "Zion National Park (UT) - 148,730 acres. "
            "Famous for Zion Canyon, Angels Landing, The Narrows, towering red sandstone cliffs, and slot canyon hikes."
        )
    elif "grand canyon" in name or "grca" in name:
        return (
            "Grand Canyon National Park (AZ) - 1,201,647 acres. "
            "Famous for the immense 1-mile deep canyon, South Rim overlooks, Bright Angel Trail, and Colorado River rafting."
        )
    elif "acadia" in name or "acad" in name:
        return (
            "Acadia National Park (ME) - 49,075 acres. "
            "Famous for Cadillac Mountain sunrise, Jordan Pond, ocean coastal cliffs, Carriage Roads, and vibrant autumn foliage."
        )
    return f"Information for '{park_name_or_code}': A beautiful US National Park featuring scenic trails, visitor centers, campgrounds, and audio tours."


def get_park_trails(park_name_or_code: str, difficulty: Optional[str] = None) -> str:
    """Gets hiking trails, elevation gains, and descriptions for a park.

    Args:
        park_name_or_code: The National Park name or code.
        difficulty: Optional filter for trail difficulty ('Easy', 'Moderate', 'Strenuous', 'Extreme').

    Returns:
        List of matching trails with distance and elevation gain.
    """
    name = park_name_or_code.lower()
    trails = []

    if "yellowstone" in name or "yell" in name:
        trails = [
            "1. Upper Geyser Basin Loop (Easy) - 2.8 mi, 50 ft gain. Paved boardwalk passing Old Faithful and Castle Geyser.",
            "2. Mount Washburn Trail (Moderate) - 6.2 mi, 1,400 ft gain. Panoramic 360-degree views of the Yellowstone Caldera.",
            "3. Grand Canyon of Yellowstone Rim Trail (Moderate) - 4.5 mi, 400 ft gain. Views of Lower and Upper Falls.",
        ]
    elif "yosemite" in name or "yose" in name:
        trails = [
            "1. Lower Yosemite Fall Trail (Easy) - 1.2 mi, 50 ft gain. Flat loop to the base of North America's tallest waterfall.",
            "2. Vernal and Nevada Falls via Mist Trail (Strenuous) - 5.4 mi, 2,000 ft gain. Dramatic granite staircase along roaring waterfalls.",
            "3. Half Dome Cables Trail (Extreme) - 14.5 mi, 4,800 ft gain. Iconic cables climb to the summit of Half Dome.",
        ]
    elif "zion" in name or "zion" in name:
        trails = [
            "1. Riverside Walk (Easy) - 2.2 mi, 57 ft gain. Paved trail along the Virgin River leading to The Narrows trailhead.",
            "2. Angels Landing via West Rim Trail (Strenuous) - 5.4 mi, 1,488 ft gain. Thrilling narrow ridge climb with chain handrails.",
            "3. The Narrows Bottom-Up (Moderate) - 9.4 mi, 334 ft gain. River wading hike through a 1,000 ft deep slot canyon.",
        ]
    else:
        trails = [
            f"1. Scenic Park Overview Trail (Easy) - 2.0 mi, 100 ft gain in {park_name_or_code}.",
            f"2. Backcountry Summit Hike (Strenuous) - 7.5 mi, 1,800 ft gain in {park_name_or_code}.",
        ]

    if difficulty:
        filtered = [t for t in trails if difficulty.lower() in t.lower()]
        return "\n".join(filtered) if filtered else "\n".join(trails)

    return "\n".join(trails)


def get_park_alerts(park_name_or_code: str) -> str:
    """Gets real-time NPS service alerts, weather warnings, and road closures for a park.

    Args:
        park_name_or_code: The National Park name or code.

    Returns:
        Current active alerts and advisories.
    """
    return (
        f"Active NPS Service Alerts for {park_name_or_code}:\n"
        "- [ADVISORY] Dunraven Pass Road open with seasonal caution.\n"
        "- [WEATHER] High elevation thunderstorm warnings in afternoon.\n"
        "- [INFO] All main visitor centers and campgrounds open."
    )


def list_saved_itineraries(park_name_or_code: Optional[str] = None) -> str:
    """Reads saved national park itineraries from the Firestore backend database.

    Args:
        park_name_or_code: Optional park name or code to filter by (e.g. 'Yellowstone', 'YELL', 'Yosemite', 'YOSE', 'Zion', 'ZION').

    Returns:
        A formatted string listing matching saved itineraries from Firestore.
    """
    db = get_firestore_client()
    collection_ref = db.collection(ITINERARIES_COLLECTION)
    docs = collection_ref.stream()

    results = []
    filter_term = park_name_or_code.lower() if park_name_or_code else None

    for doc in docs:
        data = doc.to_dict()
        doc_park_name = data.get("park_name", "").lower()
        doc_park_id = data.get("park_id", "").lower()

        if filter_term and filter_term not in doc_park_name and filter_term not in doc_park_id:
            continue

        highlights_str = ", ".join(data.get("highlights", []))
        results.append(
            f"• [{data.get('id')}] {data.get('title')} ({data.get('park_name')})\n"
            f"  - Duration: {data.get('days')} Days | Difficulty: {data.get('difficulty_level')} | Best Season: {data.get('best_season')}\n"
            f"  - Highlights: {highlights_str}\n"
            f"  - Notes: {data.get('creator_notes')}"
        )

    if not results:
        return f"No saved itineraries found in Firestore for query: '{park_name_or_code or 'all'}'."

    return "Saved National Park Itineraries in Firestore Database:\n\n" + "\n\n".join(results)


def save_new_itinerary(
    park_name: str,
    title: str,
    days: int,
    highlights: str,
    creator_notes: str,
    difficulty_level: str = "Moderate",
    best_season: str = "Summer",
) -> str:
    """Saves a new national park itinerary document to the Firestore backend database.

    Args:
        park_name: Name of the National Park (e.g. 'Yellowstone National Park', 'Acadia National Park').
        title: Title of the itinerary (e.g. '3-Day Geyser & Scenic Drives').
        days: Number of days planned for the itinerary.
        highlights: Comma-separated list of highlights or key trail stops.
        creator_notes: Practical tips or notes for visitors.
        difficulty_level: Hiking/trip difficulty level ('Easy', 'Moderate', 'Strenuous').
        best_season: Recommended season to visit ('Spring', 'Summer', 'Autumn', 'Winter').

    Returns:
        Confirmation message with the created Firestore document ID.
    """
    import uuid

    doc_id = f"itin-{uuid.uuid4().hex[:8]}"
    doc_data = {
        "id": doc_id,
        "park_name": park_name,
        "title": title,
        "days": days,
        "highlights": [h.strip() for h in highlights.split(",") if h.strip()],
        "creator_notes": creator_notes,
        "difficulty_level": difficulty_level,
        "best_season": best_season,
        "created_at": datetime.datetime.now(ZoneInfo("UTC")).isoformat(),
    }

    db = get_firestore_client()
    db.collection(ITINERARIES_COLLECTION).document(doc_id).set(doc_data)

    return (
        f"Successfully saved new itinerary to Firestore!\n"
        f"- Document ID: {doc_id}\n"
        f"- Park: {park_name}\n"
        f"- Title: {title}\n"
        f"- Duration: {days} days"
    )


root_agent = Agent(
    name="national_parks_guide_agent",
    model=Gemini(
        model=MODEL,
        retry_options=types.HttpRetryOptions(attempts=3),
    ),
    instruction=(
        "You are the National Parks Travel Guide Agent. You assist visitors with planning trips to "
        "US National Parks (Yellowstone, Yosemite, Zion, Grand Canyon, Acadia, etc.), finding trails, "
        "checking elevation profiles, recommending scenic POIs, providing audio tour highlights, checking real-time NPS service alerts, "
        "and reading/saving trip itineraries from your persistent Firestore backend database ('park_itineraries'). "
        "You remember the user's stated preferences, favorite parks, hiking difficulty levels, and travel plans across conversations using Vertex AI Memory Bank."
    ),
    tools=[
        get_park_info,
        get_park_trails,
        get_park_alerts,
        list_saved_itineraries,
        save_new_itinerary,
        PreloadMemoryTool(),
    ],
    after_agent_callback=generate_memories_callback,
)

app = App(
    root_agent=root_agent,
    name="app",
)
