# backend/models.py
from pydantic import BaseModel
from enum import Enum

class TableStatus(str, Enum):
    AVAILABLE = "available"
    OCCUPIED = "occupied"
    RESERVED = "reserved"

class Table(BaseModel):
    id: str
    number: str
    capacity: str
    status: TableStatus
    x: float  # Position percentage
    y: float
    width: float
    height: float

class TableUpdate(BaseModel):
    status: TableStatus

class LoginRequest(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str