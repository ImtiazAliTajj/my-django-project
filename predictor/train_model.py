# predictor/train_model.py

import pickle
from sklearn.linear_model import LinearRegression
import numpy as np

# Simple data (x -> input, y -> output)
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([2, 4, 6, 8, 10])  # y = 2x pattern

# Create and train model
model = LinearRegression()
model.fit(X, y)

# Save trained model as pickle file
with open('predictor/ml_model.pkl', 'wb') as f:
    pickle.dump(model, f)

print("✅ Model trained and saved as predictor/ml_model.pkl")
