import os
import json
import numpy as np
from PIL import Image
import tensorflow as tf

APP_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(APP_DIR, "models", "chilli", "best_chilli_model.keras")
LABEL_PATH = os.path.join(APP_DIR, "models", "chilli", "chilli_label_map.json")

IMG_SIZE = (224, 224)

def load_label_map(path):
    with open(path, "r", encoding="utf-8") as f:
        raw = json.load(f)
    return {int(k): v for k, v in raw.items()}

idx_to_label = load_label_map(LABEL_PATH)
model = tf.keras.models.load_model(MODEL_PATH)

def preprocess(img: Image.Image):
    # IMPORTANT: same as rice fix
    # DO NOT /255 if preprocess_input is inside model
    img = img.convert("RGB")
    img = img.resize(IMG_SIZE)
    x = np.array(img, dtype=np.float32)   # 0..255
    return np.expand_dims(x, 0)

def predict(path):
    img = Image.open(path)
    x = preprocess(img)
    probs = model.predict(x, verbose=0)[0]
    top = probs.argsort()[-3:][::-1]
    return [(idx_to_label[int(i)], float(probs[int(i)])) for i in top]

if __name__ == "__main__":
    
    TEST_IMAGE = os.path.expanduser("~/Desktop/chilli.jpg")  # change filename if needed

    print("MODEL:", MODEL_PATH)
    print("LABEL:", LABEL_PATH)
    print("IMAGE:", TEST_IMAGE)

    print("\nTOP 3:")
    for lab, p in predict(TEST_IMAGE):
        print(lab, p)