"""Transport estimate API"""
from fastapi import APIRouter, Query

router = APIRouter()

# Rough interstate transport estimates (AUD)
TRANSPORT_MATRIX = {
    ("NSW", "VIC"): (400, 800),
    ("NSW", "QLD"): (500, 1000),
    ("NSW", "WA"): (2000, 4000),
    ("NSW", "SA"): (600, 1200),
    ("VIC", "QLD"): (800, 1600),
    ("VIC", "WA"): (2500, 5000),
    ("VIC", "SA"): (400, 800),
    ("QLD", "WA"): (3000, 6000),
    ("QLD", "SA"): (1200, 2400),
    ("WA", "SA"): (2000, 4000),
}


@router.get("/transport")
def get_transport_estimate(
    from_state: str = Query(alias="from"),
    to_state: str = Query(alias="to"),
):
    from_state = from_state.upper()[:2] if from_state else ""
    to_state = to_state.upper()[:2] if to_state else ""
    if from_state == to_state:
        return {"min": 0, "max": 200, "currency": "AUD", "notes": "Same state - local transport"}
    key = tuple(sorted([from_state, to_state]))
    for (a, b), (lo, hi) in TRANSPORT_MATRIX.items():
        if sorted([a[:2], b[:2]]) == list(key) or (from_state in a and to_state in b):
            return {"min": lo, "max": hi, "currency": "AUD"}
    return {"min": 500, "max": 2000, "currency": "AUD", "notes": "Estimate - contact transporters for quote"}
