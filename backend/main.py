# backend/main.py
from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import json
import os
from models import Table, TableUpdate, TableStatus, LoginRequest, Token
from auth import authenticate_user, create_access_token, verify_token

# Initialize FastAPI app
app = FastAPI(title="Restaurant Table Management API")

# CORS configuration - Fixed for Vercel
allowed_origins = [
    "http://localhost:5173",
    "http://localhost:5174",
]

# Add VERCEL_URL from environment if available
vercel_url = os.getenv("VERCEL_URL")
if vercel_url:
    allowed_origins.append(f"https://{vercel_url}")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
    allow_origin_regex=r"https://.*\.vercel\.app$",
)

TABLES_FILE = "tables_state.json"

def init_tables():
    initial_tables = [
        {"id": "t1", "number": "T1", "capacity": "4-6 PAX", "status": "available", "x": 10, "y": 10, "width": 18, "height": 12},
        {"id": "t2", "number": "T2", "capacity": "4-6 PAX", "status": "available", "x": 35, "y": 10, "width": 18, "height": 12},
        {"id": "t3", "number": "T3", "capacity": "8-10 PAX", "status": "available", "x": 62, "y": 10, "width": 28, "height": 12},
        {"id": "t4", "number": "T4", "capacity": "8-10 PAX", "status": "available", "x": 10, "y": 35, "width": 28, "height": 12},
        {"id": "t5", "number": "T5", "capacity": "4-6 PAX", "status": "available", "x": 42, "y": 45, "width": 18, "height": 12},
        {"id": "t6", "number": "T6", "capacity": "8-10 PAX", "status": "available", "x": 65, "y": 35, "width": 28, "height": 12},
        {"id": "t7", "number": "T7", "capacity": "8-10 PAX", "status": "available", "x": 30, "y": 70, "width": 40, "height": 12},
    ]
    
    if not os.path.exists(TABLES_FILE):
        with open(TABLES_FILE, 'w') as f:
            json.dump(initial_tables, f, indent=2)
    
    return initial_tables

def load_tables():
    try:
        with open(TABLES_FILE, 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        return init_tables()

def save_tables(tables):
    with open(TABLES_FILE, 'w') as f:
        json.dump(tables, f, indent=2)

@app.on_event("startup")
async def startup_event():
    init_tables()

@app.get("/")
def read_root():
    return {"message": "Restaurant Table Management API", "status": "running"}

@app.get("/api/tables", response_model=List[Table])
def get_tables():
    tables = load_tables()
    return tables

@app.put("/api/tables/{table_id}", response_model=Table)
def update_table_status(
    table_id: str,
    update: TableUpdate,
    username: str = Depends(verify_token)
):
    tables = load_tables()
    
    for table in tables:
        if table["id"] == table_id:
            table["status"] = update.status.value
            save_tables(tables)
            return table
    
    raise HTTPException(status_code=404, detail="Table not found")

@app.post("/api/auth/login", response_model=Token)
def login(login_data: LoginRequest):
    if not authenticate_user(login_data.username, login_data.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password"
        )
    
    access_token = create_access_token(data={"sub": login_data.username})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}