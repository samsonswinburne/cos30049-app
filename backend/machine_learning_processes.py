import joblib
from pathlib import Path

import numpy as np
import pandas as pd
import sklearn.preprocessing
from sklearn.ensemble import RandomForestClassifier
from sklearn.cluster import DBSCAN
from sklearn.model_selection import train_test_split

BASE = Path(__file__).resolve().parent
X = None
y = None
spam_df = None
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
def initClusterFiles():
    global spam_df, X, y
    spam_df = pd.read_csv("data/micro_clusters.csv")
    X = spam_df[['urls', 'non_alphanumeric_punctuation_coefficient',
                 'email_in_name', 'contains_sexual_word',
                 'capital_coefficient', 'email_length',
                 'whitespace_coefficient', 'contains_currency']]
    y = spam_df['avg_spam']

    print(type(y))
    print(type(X))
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
    initClusterFiles()
def predict_dbscan(input_array, label):
    global X,y


    input_array = np.delete(input_array,  [9, 6], axis=1)
    input_df = pd.DataFrame(input_array, columns = X.columns)
    input_df = input_df.astype(float)

    print(input_df.shape)

    print(type(input_df))
    input_y = pd.Series(1)
    print(type(input_y))


    X_train, X_test, y_train, y_test = train_test_split(
        pd.concat([X, input_df], ignore_index=True), pd.concat([y, input_y], ignore_index=True), test_size=0.2, random_state=42
    )
    print(X_train.shape)
    dbscan = DBSCAN(eps=0.5, min_samples=5)
    clusters = dbscan.fit_predict(X_train)
    labels = dbscan.labels_
    print("THIS IS THE lABEL!!")
    print(labels[-1])
    print("\n\n")
    n_clusters = len(set(clusters)) - (1 if -1 in clusters else 0)
    n_noise = list(clusters).count(-1)
    print(f"\nNumber of clusters found: {n_clusters}")
    print(f"Noise points: {n_noise} ({n_noise / len(clusters) * 100:.1f}%)")
    print(f"Number of clustered points: {len(clusters) - n_noise}")

    for cluster_id in sorted(set(clusters)):
        mask = clusters == cluster_id
        cluster_labels = y_train[mask]
        total_count = len(cluster_labels)
        spam_count = cluster_labels.sum()
        spam_pct = (spam_count / total_count * 100) if total_count > 0 else 0
        name = "Noise" if cluster_id == -1 else f"Cluster {cluster_id}"
        print(f"\n{name}:")
        print(f"  Total emails: {total_count}")
        print(f"  Spam emails: {spam_count} ({spam_pct:.1f}%)")
        print(f"  Not spam: {total_count - spam_count} ({100 - spam_pct:.1f}%)")
