import sqlite3
import pandas as pd
import numpy as np
import json
import os

DB_PATH = "app.db"

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    # Create Users table
    conn.execute('''
        CREATE TABLE IF NOT EXISTS users (
            user_id TEXT PRIMARY KEY,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            full_name TEXT NOT NULL,
            preferences TEXT
        )
    ''')
    
    # Create Interactions table
    conn.execute('''
        CREATE TABLE IF NOT EXISTS CourseInteractions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id TEXT NOT NULL,
            course_id TEXT NOT NULL,
            rating INTEGER NOT NULL,
            timestamp TEXT NOT NULL
        )
    ''')
    conn.commit()
    conn.close()

# Initialize DB on import
init_db()

# -----------------------------
# Local File Paths
# -----------------------------
# Assuming backend runs from /backend and files are in /ml-training
BASE_DATA_DIR = os.path.join("..", "ml-training")

def load_courses_from_s3():
    # Renamed functionally but actually loads local fallback now
    path = os.path.join(BASE_DATA_DIR, "cleaned_courses.csv")
    return pd.read_csv(path)

def load_csv_from_s3(relative_path):
    path = os.path.join(BASE_DATA_DIR, relative_path)
    return pd.read_csv(path)

def load_embeddings():
    user_factors = load_csv_from_s3("embeddings/user_factors.csv")
    item_factors = load_csv_from_s3("embeddings/item_factors.csv")
    user_mapping = load_csv_from_s3("embeddings/user_index_mapping.csv")
    course_mapping = load_csv_from_s3("embeddings/course_index_mapping.csv")

    # Convert string list to numpy array
    user_factors["features"] = user_factors["features"].apply(
        lambda x: np.array(eval(x))
    )

    item_factors["features"] = item_factors["features"].apply(
        lambda x: np.array(eval(x))
    )

    return user_factors, item_factors, user_mapping, course_mapping