from flask import Flask, request, jsonify
from flask_cors import CORS
import sys
import os

# ✅ Allow importing from project root
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

# ✅ Import predictor correctly
from ml.predictor import predict_placement

# --------------------------
# Flask App Setup
# --------------------------
app = Flask(__name__)
CORS(app)

# --------------------------
# Health Check Route
# --------------------------
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "✅ Flask API is running successfully!"})


# --------------------------
# Prediction API
# --------------------------
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(force=True)

        features = data.get("features", {})
        skills = data.get("skills", [])
        role = data.get("role", "")

        # ✅ Validation
        if not features:
            return jsonify({"error": "Missing 'features' in request"}), 400

        # ✅ ML Prediction Call
        result = predict_placement(features, skills, role)

        return jsonify(result), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# --------------------------
# App Runner
# --------------------------
if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
