import sys
import json
import pandas as pd
import numpy as np
import joblib

model_filename = "dropout_model.joblib"
encoder_filename = "risk_level_label_encoder.joblib"
columns_filename = "model_training_columns.joblib"

try:
    model = joblib.load(model_filename)
    label_encoder = joblib.load(encoder_filename)
    model_columns = joblib.load(columns_filename)
except Exception as e:
    print(json.dumps({"error": f"Model load failed: {str(e)}"}))
    sys.exit(1)


def predict(user_data):
    df_new = pd.DataFrame([user_data])
    for col in ["has_internet_at_home", "works_part_time"]:
        if col in df_new:
            df_new[col] = df_new[col].map({"yes": 1, "no": 0})
    df_new = pd.get_dummies(df_new)
    df_new = df_new.reindex(columns=model_columns, fill_value=0)
    prediction_numeric = model.predict(df_new)
    prediction_proba = model.predict_proba(df_new)
    prediction_label = label_encoder.inverse_transform(prediction_numeric)
    return {
        "risk_level": prediction_label[0],
        "probabilities": {
            label: float(prob)
            for label, prob in zip(label_encoder.classes_, prediction_proba[0])
        },
    }


if __name__ == "__main__":
    try:
        user_data = json.loads(sys.argv[1])
        result = predict(user_data)
        print(json.dumps(result))
    except Exception as e:
        print(json.dumps({"error": str(e)}))
        sys.exit(1)
