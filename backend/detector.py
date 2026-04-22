from ultralytics import YOLO

MODEL_PATH = "model/best.pt"
model = YOLO(MODEL_PATH)

def detect_plate(image_path: str):
    results = model(image_path, conf=0.75)

    detections = []
    for result in results:
        boxes = result.boxes
        if boxes is None:
            continue

        for box in boxes:
            coords = box.xyxy[0].tolist()
            conf = float(box.conf[0])
            cls = int(box.cls[0])

            detections.append({
                "bbox": coords,
                "confidence": conf,
                "class_id": cls
            })

    return detections