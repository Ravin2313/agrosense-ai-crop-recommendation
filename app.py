# app.py
from flask import Flask, render_template, request
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler, LabelEncoder
from xgboost import XGBClassifier
from sklearn.metrics import accuracy_score
from fuzzy_crop_advisor import FuzzyCropAdvisor
from genetic_optimizer import GeneticOptimizer
import os

app = Flask(__name__)

# -------------------------------
# Load & Train Model
# -------------------------------
def train_model(csv_path):
    data = pd.read_csv(csv_path)
    X = data.drop('label', axis=1)
    y = data['label']

    le = LabelEncoder()
    y_encoded = le.fit_transform(y)

    X_train, X_test, y_train, y_test = train_test_split(X, y_encoded, test_size=0.2, random_state=42)

    scaler = StandardScaler()
    X_train = scaler.fit_transform(X_train)
    X_test = scaler.transform(X_test)

    model = XGBClassifier(n_estimators=200, learning_rate=0.1, max_depth=6, random_state=42)
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    acc = accuracy_score(y_test, y_pred)

    return model, scaler, le, round(acc * 100, 2)

# -------------------------------
# Setup
# -------------------------------
csv_path = "Crop_recommendation.csv"
model, scaler, le, accuracy = train_model(csv_path)
fuzzy_advisor = FuzzyCropAdvisor()
optimizer = GeneticOptimizer()

# -------------------------------
# Routes
# -------------------------------
@app.route('/')
def home():
    return render_template('index.html', accuracy=accuracy)

@app.route('/predict', methods=['POST'])
def predict():
    try:
        N = float(request.form['N'])
        P = float(request.form['P'])
        K = float(request.form['K'])
        temperature = float(request.form['temperature'])
        humidity = float(request.form['humidity'])
        ph = float(request.form['ph'])
        rainfall = float(request.form['rainfall'])

        features = scaler.transform([[N, P, K, temperature, humidity, ph, rainfall]])
        prediction_num = model.predict(features)[0]
        predicted_crop = le.inverse_transform([prediction_num])[0]

        soil_fertility = (N + P + K) / 3 / 20  # normalize to 0–10 scale

        # -------------------------------
        # Fuzzy Output
        # -------------------------------
        fuzzy_output = fuzzy_advisor.recommend(rainfall, soil_fertility)
        water = fuzzy_output['water']
        fertilizer = fuzzy_output['fertilizer']

        # -------------------------------
        # Genetic Optimization
        # -------------------------------
        optimizer.setup(water, fertilizer)
        optimized = optimizer.optimize()

        optimized_water = optimized['optimized_water']
        optimized_fertilizer = optimized['optimized_fertilizer']

        return render_template(
            'index.html',
            accuracy=accuracy,
            result=f"🌾 Recommended Crop: {predicted_crop}",
            water=f"💧 Fuzzy Water: {water:.2f} → Optimized: {optimized_water:.2f}",
            fertilizer=f"🌱 Fuzzy Fertilizer: {fertilizer:.2f} → Optimized: {optimized_fertilizer:.2f}"
        )

    except Exception as e:
        return render_template('index.html', accuracy=accuracy, result=f"Error: {e}")

if __name__ == "__main__":
    app.run(debug=True)
