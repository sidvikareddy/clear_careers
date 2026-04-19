from flask import Flask, jsonify, request
from importlib import import_module
from typing import Any, Callable, cast

from dotenv import load_dotenv
import os
import json
import csv
import sqlite3
from pathlib import Path
from datetime import datetime

load_dotenv()

app = Flask(__name__)
cast(Any, app.json).sort_keys = False
cors_setup: Callable[[Flask], None] | None = None
try:
    cors_setup = cast(Callable[[Flask], None], import_module("flask_cors").CORS)
except ModuleNotFoundError:
    cors_setup = None

if cors_setup is not None:
    cors_setup(app)
else:
    @app.after_request
    def add_cors_headers(response):
        response.headers["Access-Control-Allow-Origin"] = "*"
        response.headers["Access-Control-Allow-Headers"] = "Content-Type,Authorization"
        response.headers["Access-Control-Allow-Methods"] = "GET,POST,PUT,DELETE,OPTIONS"
        return response

API_KEY = os.getenv("API_KEY")
BASE_DIR = Path(__file__).resolve().parent
DB_PATH = BASE_DIR / "clearcareers.db"
DATASET_PATH = BASE_DIR.parent / "src" / "data" / "clearcareers_data.json"
CLUSTER_SUMMARY_PATH = BASE_DIR.parent / "public" / "data" / "ClusterSummary.csv"

PASSION_TO_CLUSTER = {
    "Building Technology": "Cluster 1",
    "Helping People": "Cluster 2",
    "Creating Art/Media": "Cluster 3",
    "Running a Business": "Cluster 4",
    "Environment": "Cluster 5",
    "Law & Society": "Cluster 6",
}


def get_conn() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def column_exists(conn: sqlite3.Connection, table: str, column: str) -> bool:
    rows = conn.execute(f"PRAGMA table_info({table})").fetchall()
    return any(row["name"] == column for row in rows)


def ensure_careers_schema(conn: sqlite3.Connection) -> None:
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS careers (
            id INTEGER PRIMARY KEY,
            title TEXT NOT NULL,
            cluster TEXT,
            demand_level TEXT,
            entry_salary TEXT
        )
        """
    )

    # Keep backward compatibility with old rows while adding full dataset fields.
    columns_to_add = {
        "one_line_summary": "TEXT",
        "what_they_do": "TEXT",
        "industries": "TEXT",
        "mid_salary": "TEXT",
        "senior_salary": "TEXT",
        "top_earnings": "TEXT",
        "growth_rate": "TEXT",
        "ai_impact": "TEXT",
        "core_skills": "TEXT",
        "key_certifications": "TEXT",
        "degree_required": "TEXT",
        "work_life_balance": "TEXT",
        "stress_level": "TEXT",
        "entry_path": "TEXT",
        "who_should_choose": "TEXT",
        "who_should_avoid": "TEXT",
        "verdict": "TEXT",
        "money_score": "REAL",
        "growth_score": "REAL",
        "stability_score": "REAL",
    }

    for column, column_type in columns_to_add.items():
        if not column_exists(conn, "careers", column):
            conn.execute(f"ALTER TABLE careers ADD COLUMN {column} {column_type}")


def seed_clusters(conn: sqlite3.Connection) -> None:
    conn.execute(
        """
        CREATE TABLE IF NOT EXISTS clusters (
            cluster_id TEXT PRIMARY KEY,
            cluster_name TEXT NOT NULL
        )
        """
    )

    if not CLUSTER_SUMMARY_PATH.exists():
        return

    with CLUSTER_SUMMARY_PATH.open("r", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        rows = [
            (str(row.get("cluster_id", "")).strip(), str(row.get("cluster_name", "")).strip())
            for row in reader
        ]

    rows = [(cluster_id, cluster_name) for cluster_id, cluster_name in rows if cluster_id and cluster_name]
    if not rows:
        return

    conn.executemany(
        """
        INSERT INTO clusters (cluster_id, cluster_name)
        VALUES (?, ?)
        ON CONFLICT(cluster_id) DO UPDATE SET cluster_name = excluded.cluster_name
        """,
        rows,
    )


def seed_careers(conn: sqlite3.Connection) -> None:
    if not DATASET_PATH.exists():
        return

    with DATASET_PATH.open("r", encoding="utf-8") as f:
        careers_data = json.load(f)

    rows: list[tuple[Any, ...]] = []
    for item in careers_data:
        career_id = int(item.get("No.", 0) or 0)
        if career_id <= 0:
            continue

        rows.append(
            (
                career_id,
                item.get("Career Name", "Unknown Career"),
                item.get("Cluster", ""),
                item.get("Demand Level", ""),
                item.get("Entry Salary (LPA)", ""),
                item.get("One-Line Summary", ""),
                item.get("What They Do", ""),
                item.get("Industries", ""),
                item.get("Mid Salary (LPA)", ""),
                item.get("Senior Salary (LPA)", ""),
                item.get("Top Earnings (LPA)", ""),
                item.get("Growth Rate", ""),
                item.get("AI Impact", ""),
                item.get("Core Skills", ""),
                item.get("Key Certifications", ""),
                item.get("Degree Required", ""),
                item.get("Work-Life Balance", ""),
                item.get("Stress Level", ""),
                item.get("Entry Path", ""),
                item.get("Who Should Choose", ""),
                item.get("Who Should Avoid", ""),
                item.get("Verdict", ""),
                item.get("Money Score"),
                item.get("Growth Score"),
                item.get("Stability Score"),
            )
        )

    if not rows:
        return

    conn.executemany(
        """
        INSERT INTO careers (
            id,
            title,
            cluster,
            demand_level,
            entry_salary,
            one_line_summary,
            what_they_do,
            industries,
            mid_salary,
            senior_salary,
            top_earnings,
            growth_rate,
            ai_impact,
            core_skills,
            key_certifications,
            degree_required,
            work_life_balance,
            stress_level,
            entry_path,
            who_should_choose,
            who_should_avoid,
            verdict,
            money_score,
            growth_score,
            stability_score
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
            title = excluded.title,
            cluster = excluded.cluster,
            demand_level = excluded.demand_level,
            entry_salary = excluded.entry_salary,
            one_line_summary = excluded.one_line_summary,
            what_they_do = excluded.what_they_do,
            industries = excluded.industries,
            mid_salary = excluded.mid_salary,
            senior_salary = excluded.senior_salary,
            top_earnings = excluded.top_earnings,
            growth_rate = excluded.growth_rate,
            ai_impact = excluded.ai_impact,
            core_skills = excluded.core_skills,
            key_certifications = excluded.key_certifications,
            degree_required = excluded.degree_required,
            work_life_balance = excluded.work_life_balance,
            stress_level = excluded.stress_level,
            entry_path = excluded.entry_path,
            who_should_choose = excluded.who_should_choose,
            who_should_avoid = excluded.who_should_avoid,
            verdict = excluded.verdict,
            money_score = excluded.money_score,
            growth_score = excluded.growth_score,
            stability_score = excluded.stability_score
        """,
        rows,
    )


def init_db() -> None:
    with get_conn() as conn:
        ensure_careers_schema(conn)
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS user_profiles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS onboarding_profiles (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                contact TEXT NOT NULL,
                subjects TEXT NOT NULL,
                superpowers TEXT NOT NULL,
                passions TEXT NOT NULL,
                profile_summary TEXT NOT NULL,
                suggested_careers TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        seed_clusters(conn)
        seed_careers(conn)


def build_profile_summary(name: str, superpowers: list[str], passions: list[str]) -> str:
    strengths = ", ".join(superpowers[:3]) if superpowers else "curiosity"
    interests = ", ".join(passions[:2]) if passions else "exploring different fields"
    return (
        f"{name} is a student with strengths in {strengths}. "
        f"They are most excited about {interests}."
    )


def suggest_careers(passions: list[str]) -> list[dict[str, Any]]:
    preferred_clusters = [
        PASSION_TO_CLUSTER[passion]
        for passion in passions
        if passion in PASSION_TO_CLUSTER
    ]

    query = """
        SELECT id, title, cluster, demand_level, entry_salary
        FROM careers
    """
    params: tuple[Any, ...] = ()
    if preferred_clusters:
        placeholders = ",".join(["?"] * len(preferred_clusters))
        query += f" WHERE cluster IN ({placeholders})"
        params = tuple(preferred_clusters)

    query += " ORDER BY id ASC LIMIT 5"

    with get_conn() as conn:
        rows = conn.execute(query, params).fetchall()
    return [dict(row) for row in rows]

@app.route("/")
def home():
    return jsonify({
        "message": "Clear Careers Backend is running 🚀",
        "api_key_loaded": bool(API_KEY),
        "database": str(DB_PATH)
    })

@app.route("/careers")
def careers():
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT id, title, cluster, demand_level, entry_salary
            FROM careers
            ORDER BY id ASC
            """
        ).fetchall()
    return jsonify([dict(row) for row in rows])


@app.route("/careers/full")
def careers_full():
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT
                id,
                title,
                cluster,
                one_line_summary,
                what_they_do,
                industries,
                entry_salary,
                mid_salary,
                senior_salary,
                top_earnings,
                demand_level,
                growth_rate,
                ai_impact,
                core_skills,
                key_certifications,
                degree_required,
                work_life_balance,
                stress_level,
                entry_path,
                who_should_choose,
                who_should_avoid,
                verdict,
                money_score,
                growth_score,
                stability_score
            FROM careers
            ORDER BY id ASC
            """
        ).fetchall()
    return jsonify([dict(row) for row in rows])


@app.route("/clusters")
def clusters():
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT cluster_id, cluster_name
            FROM clusters
            ORDER BY CAST(REPLACE(LOWER(cluster_id), 'cluster', '') AS INTEGER) ASC
            """
        ).fetchall()
    return jsonify([dict(row) for row in rows])


@app.route("/users", methods=["POST"])
def create_user_profile():
    payload = request.get_json(silent=True) or {}
    name = str(payload.get("name", "")).strip()
    email = str(payload.get("email", "")).strip()

    if not name or not email:
        return jsonify({"error": "name and email are required"}), 400

    with get_conn() as conn:
        cursor = conn.execute(
            """
            INSERT INTO user_profiles (name, email, created_at)
            VALUES (?, ?, ?)
            """,
            (name, email, datetime.utcnow().isoformat()),
        )
    return jsonify({"id": cursor.lastrowid, "name": name, "email": email}), 201


@app.route("/users", methods=["GET"])
def get_user_profiles():
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT id, name, email, created_at
            FROM user_profiles
            ORDER BY id DESC
            """
        ).fetchall()
    return jsonify([dict(row) for row in rows])


@app.route("/profiles", methods=["POST"])
def create_onboarding_profile():
    payload = request.get_json(silent=True) or {}

    name = str(payload.get("name", "")).strip()
    email = str(payload.get("email", "")).strip()
    contact = str(payload.get("contact", "")).strip()
    subjects = payload.get("subjects", [])
    superpowers = payload.get("superpowers", [])
    passions = payload.get("passions", [])

    if not name or not email or not contact:
        return jsonify({"error": "name, email, and contact are required"}), 400
    if not isinstance(subjects, list) or not subjects:
        return jsonify({"error": "at least one subject is required"}), 400
    if not isinstance(superpowers, list) or not superpowers:
        return jsonify({"error": "at least one superpower is required"}), 400
    if not isinstance(passions, list) or not passions:
        return jsonify({"error": "at least one passion is required"}), 400

    profile_summary = build_profile_summary(name, superpowers, passions)
    career_suggestions = suggest_careers(passions)

    created_at = datetime.utcnow().isoformat()
    with get_conn() as conn:
        cursor = conn.execute(
            """
            INSERT INTO onboarding_profiles (
                name,
                email,
                contact,
                subjects,
                superpowers,
                passions,
                profile_summary,
                suggested_careers,
                created_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                name,
                email,
                contact,
                json.dumps(subjects),
                json.dumps(superpowers),
                json.dumps(passions),
                profile_summary,
                json.dumps(career_suggestions),
                created_at,
            ),
        )
        profile_id = cursor.lastrowid

    return jsonify(
        {
            "id": profile_id,
            "name": name,
            "email": email,
            "contact": contact,
            "subjects": subjects,
            "superpowers": superpowers,
            "passions": passions,
            "profile_summary": profile_summary,
            "suggested_careers": career_suggestions,
            "created_at": created_at,
        }
    ), 201


@app.route("/profiles/<int:profile_id>", methods=["GET"])
def get_onboarding_profile(profile_id: int):
    with get_conn() as conn:
        row = conn.execute(
            """
            SELECT id, name, email, contact, subjects, superpowers, passions,
                   profile_summary, suggested_careers, created_at
            FROM onboarding_profiles
            WHERE id = ?
            """,
            (profile_id,),
        ).fetchone()

    if row is None:
        return jsonify({"error": "profile not found"}), 404

    profile = dict(row)
    profile["subjects"] = json.loads(profile["subjects"])
    profile["superpowers"] = json.loads(profile["superpowers"])
    profile["passions"] = json.loads(profile["passions"])
    profile["suggested_careers"] = json.loads(profile["suggested_careers"])
    return jsonify(profile)


@app.route("/insights", methods=["GET"])
def get_insights():
    """
    Returns curated insights for career exploration.
    In production, this would fetch from an external API, database, or Gemini.
    """
    insights = [
        {
            "id": "insight-1",
            "title": "AI Internship Cohort Open for Engineering Students",
            "category": "Opportunity",
            "source": "Google Careers",
            "publishedAt": "2026-04-12T08:30:00.000Z",
            "summary": "Apply now for a 12-week AI internship for software engineering learners.",
            "tags": ["AI", "Software Engineering", "Internship"],
            "link": "https://www.google.com/search?q=AI+internship+for+students",
        },
        {
            "id": "insight-2",
            "title": "MIT announces new scholarship for tech-focused students",
            "category": "Scholarship",
            "source": "MIT News",
            "publishedAt": "2026-04-12T06:15:00.000Z",
            "summary": "Scholarship fund for computer science and AI students.",
            "tags": ["Scholarship", "Technology", "Design"],
            "link": "https://news.mit.edu/",
        },
        {
            "id": "insight-3",
            "title": "How AI is shaping student career briefs",
            "category": "Innovation",
            "source": "TechCrunch",
            "publishedAt": "2026-04-11T18:50:00.000Z",
            "summary": "AI tools help students discover skills, internships, and scholarships faster.",
            "tags": ["AI", "Innovation", "FutureOfWork"],
            "link": "https://techcrunch.com/",
        },
    ]
    return jsonify(insights)


@app.route("/hubs", methods=["GET"])
def get_hubs():
    """
    Returns career community hubs for peer learning.
    """
    hubs = [
        {
            "id": "software-engineering",
            "name": "Software Engineering",
            "description": "Live discussion for learners building software careers.",
            "explorers": 1240,
            "status": "Active",
        },
        {
            "id": "ux-design",
            "name": "UX Design",
            "description": "Share design thinking, prototyping tips, and portfolio advice.",
            "explorers": 892,
            "status": "Growing",
        },
        {
            "id": "product-management",
            "name": "Product Management",
            "description": "Connect with aspiring PMs and learn roadmaps and impact.",
            "explorers": 650,
            "status": "Trending",
        },
        {
            "id": "data-science",
            "name": "Data Science",
            "description": "Explore analytics, machine learning, and real-world data.",
            "explorers": 430,
            "status": "Rising",
        },
    ]
    return jsonify(hubs)


if __name__ == "__main__":
    init_db()
    app.run(debug=True)