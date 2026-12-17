from pathlib import Path

import joblib
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import GaussianNB

folder = Path(__file__).resolve().parent
data = pd.read_csv(folder / "Crop_recommendation.csv")
columns = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]

X_train, X_test, y_train, y_test = train_test_split(
    data[columns], data["label"], test_size=0.2,
    random_state=42, stratify=data["label"]
)

model = GaussianNB()
model.fit(X_train, y_train)
print(f"Test accuracy: {model.score(X_test, y_test):.1%}")

sample = pd.DataFrame(
    [[90, 42, 43, 20.88, 82, 6.5, 202.94]], columns=columns
)
print("Predicted crop:", model.predict(sample)[0])
joblib.dump(model, folder / "crop_model.joblib")