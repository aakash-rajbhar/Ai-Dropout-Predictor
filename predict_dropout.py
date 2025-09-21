import sys
import json
import joblib
import numpy as np

# Load model and encoders
model = joblib.load("dropout_model.joblib")
columns = joblib.load("model_training_columns.joblib")
label_encoder = joblib.load("risk_level_label_encoder.joblib")


def predict(features):
    # features: list of values in the same order as columns
    arr = np.array([features])
    pred = model.predict(arr)
    risk = label_encoder.inverse_transform(pred)[0]
    return risk


if __name__ == "__main__":
    features = json.loads(sys.argv[1])
    risk = predict(features)
    print(json.dumps({"risk": risk}))
