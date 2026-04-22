from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from detector import detect_plate
import os
import shutil
import uuid

app = FastAPI()

# allow frontend to talk to backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[ "http://localhost:3000",
    "http://127.0.0.1:3000"],  # later replace with your real frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@app.get("/")
def home():
    return {"message": "Backend is running"}

@app.post("/detect")
async def detect(file: UploadFile = File(...)):
    file_ext = os.path.splitext(file.filename)[1].lower()
    filename = f"{uuid.uuid4()}{file_ext}"
    file_path = os.path.join(UPLOAD_DIR, filename)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    detections = detect_plate(file_path)

    plate_found = len(detections) > 0

    return {
        "filename": file.filename,
        "plate_found": plate_found,
        "num_detections": len(detections),
        "detections": detections
    }