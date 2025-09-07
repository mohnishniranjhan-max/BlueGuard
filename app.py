# app.py
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="BlueGuard-AI Simplified")

# Request schemas
class VesselData(BaseModel):
    vessel_id: str
    speed: float
    latitude: float
    longitude: float

# Dummy ML prediction
@app.post("/predict/")
def predict_behavior(data: VesselData):
    if data.speed < 2.0:
        return {"vessel_id": data.vessel_id, "behavior": "Fishing"}
    else:
        return {"vessel_id": data.vessel_id, "behavior": "Normal"}

# Dummy geospatial zone check
@app.post("/check-zone/")
def check_zone(data: VesselData):
    # Example restricted zone (simple box area)
    restricted_zone = {
        "lat_min": 10.0,
        "lat_max": 20.0,
        "lon_min": 70.0,
        "lon_max": 80.0
    }
    inside = (restricted_zone["lat_min"] <= data.latitude <= restricted_zone["lat_max"]) and \
             (restricted_zone["lon_min"] <= data.longitude <= restricted_zone["lon_max"])
    return {
        "vessel_id": data.vessel_id,
        "zone_violation": inside
    }

@app.get("/")
def root():
    return {"message": "BlueGuard-AI Backend running"}
