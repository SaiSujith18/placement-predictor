import os
import joblib
import pandas as pd
from ml.recommender import best_role_skills_match

# --------------------------
# Model paths
# --------------------------
MODEL_PATH = os.path.join(os.path.dirname(__file__), "models", "placement_predictor.joblib")
SCALER_PATH = os.path.join(os.path.dirname(__file__), "models", "scaler.joblib")

# --------------------------
# Load Model & Scaler
# --------------------------
try:
    model = joblib.load(MODEL_PATH)
    scaler = joblib.load(SCALER_PATH)
    print("✅ Model and scaler loaded successfully.")

    # ✅ SHOW EXACT TRAINED FEATURE ORDER
    print("✅ Scaler expects features in this order:")
    print(list(scaler.feature_names_in_))

except Exception as e:
    print("❌ Error loading model or scaler:", e)
    model = None
    scaler = None


# --------------------------
# REQUIRED FEATURE ORDER (AUTO-FROM TRAINING)
# --------------------------
if scaler is not None:
    REQUIRED_FEATURES = list(scaler.feature_names_in_)
else:
    REQUIRED_FEATURES = [
        "cgpa",
        "iq",
        "internship",
        "projects",
        "training",
        "technical",
        "communication",
        "stream_civil engineering",
        "stream_computer science and design",
        "stream_computer science and engineering",
        "stream_computer science in aiml",
        "stream_computer science in data science",
        "stream_electrical and electronics engineering",
        "stream_electrical engineering",
        "stream_electronics and communication engineering",
        "stream_information technology",
        "stream_mechanical engineering",
        "stream_mkt&fin",
        "stream_mkt&hr",
        "stream_other"
    ]


# --------------------------
# MAIN FUNCTION
# --------------------------
def predict_placement(user_features, user_skills, user_role):

    if model is None or scaler is None:
        return {"error": "Model or scaler not loaded"}

    try:
        # --------------------------
        # ✅ 1. FORCE CORRECT FEATURE ORDER
        # --------------------------
        clean_features = {feat: float(user_features.get(feat, 0)) for feat in REQUIRED_FEATURES}

        input_df = pd.DataFrame([clean_features], columns=REQUIRED_FEATURES)

        # ✅ DEBUG PRINT (TEMP — REMOVE AFTER SUCCESS)
        print("✅ Input sent to scaler:")
        print(input_df)

        # --------------------------
        # ✅ 2. SCALE + ML PREDICTION
        # --------------------------
        input_scaled = scaler.transform(input_df)

        ml_pred = int(model.predict(input_scaled)[0])
        ml_proba = round(float(model.predict_proba(input_scaled)[0][1] * 100), 2)

        # --------------------------
        # ✅ 3. SKILLS MATCHING
        # --------------------------
        matched_role, matched_skills, skills_score, recommended = best_role_skills_match(
            user_skills, user_role
        )

        # --------------------------
        # ✅ 4. FINAL RESPONSE
        # --------------------------
        return {
            "Placement Prediction": f"{ml_proba}%",
            "Placement Class": "Placed" if ml_pred == 1 else "Not Placed",
            "Matched Role": matched_role,
            "Matched Skills": matched_skills,
            "Skills Match Score": skills_score,
            "Recommended Skills": recommended
        }

    except Exception as e:
        print("❌ Prediction Error:", str(e))
        return {"error": str(e)}
