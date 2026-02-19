import numpy as np

from sklearn.ensemble import RandomForestClassifier


X = np.array([

[0.1],
[0.8],
[0.9],
[0.2],
[0.7]

])

y = np.array([0,1,1,0,1])

model = RandomForestClassifier()

model.fit(X,y)


def predict_intrusion(score):

    result = model.predict([[score]])

    if result[0] == 1:

        return "HIGH RISK"

    else:

        return "LOW RISK"
