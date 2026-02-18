# ml/train_models.py

import pandas as pd
import joblib
import os

from sklearn.preprocessing import StandardScaler, OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.ensemble import GradientBoostingClassifier

BASE_DIR = os.path.dirname(os.path.dirname(__file__))
DATA_PATH = os.path.join(BASE_DIR, "data","processed", "placement_predictor.pkl")
MODEL_DIR = os.path.join(BASE_DIR, "models")


def train_and_save_model():

    # 1️⃣ Load dataset
    print(DATA_PATH)
    df = pd.read_pickle(DATA_PATH)
    
    X = df.drop("PlacedOrNot", axis=1)
    y = df["PlacedOrNot"]

    # 2️⃣ Column groups
    num_scaled_cols = ["CGPA"]
    cat_cols = ["Gender", "Stream", "HistoryOfBacklogs"]
    passthrough_cols = ["Age", "Internships"]

    # 3️⃣ Preprocessor
    preprocessor = ColumnTransformer(
        transformers=[
            ("cgpa", StandardScaler(), num_scaled_cols),
            ("cat", OneHotEncoder(handle_unknown="ignore"), cat_cols)
        ],
        remainder="passthrough"
    )

    # 4️⃣ Gradient Boosting model
    model = GradientBoostingClassifier(
        n_estimators=200,
        learning_rate=0.05,
        max_depth=3,
        random_state=42
    )

    # 5️⃣ Pipeline
    pipeline = Pipeline([
        ("preprocessing", preprocessor),
        ("model", model)
    ])

    # 6️⃣ Train
    pipeline.fit(X, y)

    # 7️⃣ Save model & preprocessor
    os.makedirs(MODEL_DIR, exist_ok=True)

    joblib.dump(
        pipeline.named_steps["model"],
        os.path.join(MODEL_DIR, "placement_model.joblib")
    )

    joblib.dump(
        pipeline.named_steps["preprocessing"],
        os.path.join(MODEL_DIR, "preprocessor.joblib")
    )

    print("Gradient Boosting model trained with CGPA scaling only")


if __name__ == "__main__":
    train_and_save_model()

