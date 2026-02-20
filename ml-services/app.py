import os
import json
import numpy as np
from typing import Dict, Any, List

from fastapi import FastAPI, File, UploadFile, Query
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image

import tensorflow as tf

APP_DIR = os.path.dirname(os.path.abspath(__file__))
MODELS_DIR = os.path.join(APP_DIR, "models")

# Must match training
IMG_SIZE = (224, 224)

def load_label_map(path: str) -> Dict[int, str]:
    with open(path, "r", encoding="utf-8") as f:
        raw = json.load(f)
    # handle {"0":"Class"} or {0:"Class"}
    return {int(k): v for k, v in raw.items()}

class ModelBundle:
    def __init__(self, model_path: str, label_path: str):
        self.model_path = model_path
        self.label_path = label_path
        self.model = tf.keras.models.load_model(model_path)
        self.idx_to_label = load_label_map(label_path)

    def preprocess(self, img: Image.Image) -> np.ndarray:
        """
        IMPORTANT:
        Your Colab model already contains preprocess_input INSIDE model.
        So we must NOT do /255, and must NOT call preprocess_input here.
        We only:
          - RGB
          - resize to 224x224
          - float32 array (0..255)
        """
        img = img.convert("RGB")
        img = img.resize(IMG_SIZE)  # keep same behavior as Colab
        x = np.array(img, dtype=np.float32)  # 0..255
        x = np.expand_dims(x, axis=0)        # (1,224,224,3)
        return x

    def predict(self, img: Image.Image, topk: int = 3) -> Dict[str, Any]:
        x = self.preprocess(img)
        probs = self.model.predict(x, verbose=0)[0]
        top = probs.argsort()[-topk:][::-1]

        top3: List[Dict[str, Any]] = []
        for i in top:
            i = int(i)
            top3.append({"label": self.idx_to_label.get(i, str(i)), "prob": float(probs[i])})

        best_i = int(top[0])
        return {
            "label": self.idx_to_label.get(best_i, str(best_i)),
            "confidence": float(probs[best_i]),
            "top3": top3,
        }

def bundle_for(plant: str) -> ModelBundle:
    plant = plant.lower().strip()

    if plant == "rice":
        return ModelBundle(
            model_path=os.path.join(MODELS_DIR, "rice", "best_rice_model.keras"),
            label_path=os.path.join(MODELS_DIR, "rice", "rice_label_map.json"),
        )

    if plant == "chilli" or plant == "chili":
        return ModelBundle(
            model_path=os.path.join(MODELS_DIR, "chilli", "best_chilli_model.keras"),
            label_path=os.path.join(MODELS_DIR, "chilli", "chilli_label_map.json"),
        )

    raise ValueError(f"Unknown plant: {plant}")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health():
    models = []
    for name in ["rice", "chilli"]:
        p = os.path.join(MODELS_DIR, name)
        if os.path.isdir(p):
            models.append(name)
    return {"ok": True, "models": models}

@app.post("/predict")
async def predict(
    plant: str = Query(...),
    threshold: float = Query(0.85),
    file: UploadFile = File(...)
):
    try:
        b = bundle_for(plant)

        contents = await file.read()
        img = Image.open(tf.io.gfile.GFile(file.file.name, "rb")) if False else Image.open(
            # read from bytes safely
            __import__("io").BytesIO(contents)
        )

        out = b.predict(img, topk=3)
        status = "CONFIDENT" if out["confidence"] >= threshold else "UNCERTAIN"

        return {
            "ok": True,
            "plant": plant.lower(),
            "filename": file.filename,
            "label": out["label"],
            "confidence": out["confidence"],
            "status": status,
            "threshold": threshold,
            "top3": out["top3"],
        }

    except Exception as e:
        return {"ok": False, "error": str(e)}