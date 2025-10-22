import joblib
import pickles
import models
import sklearn.preprocessing
from sklearn.ensemble import RandomForestClassifier
model = None
scaler = None
def initModel():
    global model
    with open("./pickles/model.pkl", "rb") as file:
        model = joblib.load(file)
def initScaler():
    global scaler
    with open("./pickles/scaler.pkl", "rb") as file:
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
