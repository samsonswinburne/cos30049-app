import pickle
import pickles
import models
import sklearn.preprocessing
from sklearn.ensemble import RandomForestClassifier
model = None
scaler = None
def initModel():
    global model
    with open("./pickles/model.pkl", "rb") as file:
        model = pickle.load(file)
def initScaler():
    global scaler
    with open("./pickles/scaler.pkl", "rb") as file:
        scaler = pickle.load(file)
def scale(input_array):
    global scaler
    return scaler.transform(input_array)

def initialise():
    initScaler()
    initModel()
