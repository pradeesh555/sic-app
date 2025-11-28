from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Literal, List, Optional
from uuid import uuid4
import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).parent / "sic.db"

app = FastAPI(title="SIC Backend", version="0.2.0")

# Allow your Next.js app to talk to this backend
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class Item(BaseModel):
    id: str
    title: str
    description: str
    category: Literal["Food", "Clothes", "Electronics", "Other"]
    location: str
    imageUrl: str
    condition: Literal["New", "Good", "Used"]
    postedBy: str
    postedAt: str


class ItemCreate(BaseModel):
    title: str
    description: str
    category: Literal["Food", "Clothes", "Electronics", "Other"]
    location: str
    condition: Literal["New", "Good", "Used"]
    imageUrl: Optional[str] = None
    postedBy: Optional[str] = "Someone in your community"


def get_connection():
    # Create a new connection per request (simple + safe)
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute(
        """
        CREATE TABLE IF NOT EXISTS items (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            category TEXT NOT NULL,
            location TEXT NOT NULL,
            imageUrl TEXT NOT NULL,
            condition TEXT NOT NULL,
            postedBy TEXT NOT NULL,
            postedAt TEXT NOT NULL
        )
        """
    )
    conn.commit()

    # Optional seed: if no rows, insert your 4 starter items
    cur.execute("SELECT COUNT(*) AS c FROM items")
    count = cur.fetchone()["c"]
    if count == 0:
        seed_items = [
            Item(
                id="1",
                title="Kids Winter Jacket (Size 8)",
                description=(
                    "Gently used jacket, still warm and clean. "
                    "My kid outgrew it. Free for pickup."
                ),
                category="Clothes",
                location="Leander, TX",
                imageUrl=(
                    "https://images.pexels.com/photos/3758856/pexels-photo-3758856.jpeg"
                    "?auto=compress&cs=tinysrgb&w=600"
                ),
                condition="Good",
                postedBy="Asha",
                postedAt="10 min ago",
            ),
            Item(
                id="2",
                title="Aluminum Step Ladder for Home",
                description=(
                    "Sturdy 4-step aluminum ladder used for indoor home projects. "
                    "Still in good condition, just upgraded to a taller one."
                ),
                category="Other",
                location="Austin, TX",
                imageUrl=(
                    "https://images.pexels.com/photos/7214460/pexels-photo-7214460.jpeg"
                    "?auto=compress&cs=tinysrgb&w=600"
                ),
                condition="Good",
                postedBy="Carlos",
                postedAt="1 hour ago",
            ),
            Item(
                id="3",
                title="Home-cooked Veg Meals (Today Only)",
                description=(
                    "Extra portions from today’s lunch. Veg only, no eggs. "
                    "Please bring your own containers."
                ),
                category="Food",
                location="Cedar Park, TX",
                imageUrl=(
                    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
                    "?auto=compress&cs=tinysrgb&w=600"
                ),
                condition="New",
                postedBy="Meera",
                postedAt="Just now",
            ),
            Item(
                id="4",
                title="Assorted Story Books for Kids",
                description=(
                    "Bundle of 10–12 story books. English, good condition. "
                    "Free for anyone who wants to encourage reading."
                ),
                category="Other",
                location="Round Rock, TX",
                imageUrl=(
                    "https://images.pexels.com/photos/46274/pexels-photo-46274.jpeg"
                    "?auto=compress&cs=tinysrgb&w=600"
                ),
                condition="Good",
                postedBy="Sam",
                postedAt="Yesterday",
            ),
        ]

        for it in seed_items:
            cur.execute(
                """
                INSERT INTO items (
                    id, title, description, category, location,
                    imageUrl, condition, postedBy, postedAt
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    it.id,
                    it.title,
                    it.description,
                    it.category,
                    it.location,
                    it.imageUrl,
                    it.condition,
                    it.postedBy,
                    it.postedAt,
                ),
            )
        conn.commit()

    conn.close()


@app.on_event("startup")
def on_startup():
    init_db()


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/items", response_model=List[Item])
def list_items():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute(
        """
        SELECT id, title, description, category, location,
               imageUrl, condition, postedBy, postedAt
        FROM items
        ORDER BY rowid DESC
        """
    )
    rows = cur.fetchall()
    conn.close()

    return [
        Item(
            id=row["id"],
            title=row["title"],
            description=row["description"],
            category=row["category"],  # type: ignore
            location=row["location"],
            imageUrl=row["imageUrl"],
            condition=row["condition"],  # type: ignore
            postedBy=row["postedBy"],
            postedAt=row["postedAt"],
        )
        for row in rows
    ]


@app.post("/items", response_model=Item, status_code=201)
def create_item(payload: ItemCreate):
    default_image = (
        "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg"
        "?auto=compress&cs=tinysrgb&w=600"
    )

    new_item = Item(
        id=str(uuid4()),
        title=payload.title,
        description=payload.description,
        category=payload.category,
        location=payload.location,
        imageUrl=payload.imageUrl or default_image,
        condition=payload.condition,
        postedBy=payload.postedBy or "Someone in your community",
        postedAt="Just now",
    )

    conn = get_connection()
    cur = conn.cursor()
    cur.execute(
        """
        INSERT INTO items (
            id, title, description, category, location,
            imageUrl, condition, postedBy, postedAt
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            new_item.id,
            new_item.title,
            new_item.description,
            new_item.category,
            new_item.location,
            new_item.imageUrl,
            new_item.condition,
            new_item.postedBy,
            new_item.postedAt,
        ),
    )
    conn.commit()
    conn.close()

    return new_item
