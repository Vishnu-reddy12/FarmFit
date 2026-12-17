from functools import lru_cache

import joblib
import pandas as pd
from django.conf import settings
from rest_framework import serializers
from rest_framework.decorators import api_view
from rest_framework.response import Response

FEATURES = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
MODEL_PATH = settings.BASE_DIR.parent / "ml" / "crop_model.joblib"


class CropInput(serializers.Serializer):
    N = serializers.FloatField(min_value=0)
    P = serializers.FloatField(min_value=0)
    K = serializers.FloatField(min_value=0)
    temperature = serializers.FloatField()
    humidity = serializers.FloatField(min_value=0, max_value=100)
    ph = serializers.FloatField(min_value=0, max_value=14)
    rainfall = serializers.FloatField(min_value=0)


@lru_cache(maxsize=1)
def get_model():
    return joblib.load(MODEL_PATH)  # Load only the file you trained locally.


@api_view(["POST"])
def predict_crop(request):
    inputs = CropInput(data=request.data)
    inputs.is_valid(raise_exception=True)

    if not MODEL_PATH.is_file():
        return Response({"detail": "Train the crop model first."}, status=503)

    row = pd.DataFrame([inputs.validated_data], columns=FEATURES)
    crop = get_model().predict(row)[0]
    return Response({"crop": str(crop)})