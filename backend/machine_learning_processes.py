import joblib
from pathlib import Path
from . import models
import sklearn.preprocessing
from sklearn.ensemble import RandomForestClassifier

BASE = Path(__file__).resolve().parent

model = None
scaler = None

def initModel():
    global model
    with open(BASE / "pickles" / "model.pkl", "rb") as file:
        model = joblib.load(file)

def initScaler():
    global scaler
    with open(BASE / "pickles" / "scaler.pkl", "rb") as file:
        scaler = joblib.load(file)

def scale(input_array):
    global scaler
    print(scaler.feature_names_in_)
    return scaler.transform(input_array)

def predict_label(input_df):
    global model
    output = model.predict(input_df)
    print(output)
    return int(output[0])

def predict_probability(input_df):
    global model
    output = model.predict_proba(input_df)
    print(output)
    return float(output[0][1])

def initialise():
    initScaler()
    initModel()
