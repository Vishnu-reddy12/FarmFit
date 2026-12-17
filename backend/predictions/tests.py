from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework.test import APIClient

from .models import FarmerProfile

User = get_user_model()


class AuthApiTests(TestCase):
    def setUp(self):
        self.client = APIClient(enforce_csrf_checks=True)

    def csrf_headers(self):
        response = self.client.get("/api/auth/csrf/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("csrftoken", response.cookies)
        return {"HTTP_X_CSRFTOKEN": response.data["csrfToken"]}

    def create_account(self):
        user = User.objects.create_user(
            username="farmer-test",
            email="farmer@example.com",
            first_name="Test Farmer",
            password="Violet-harvest-field-97!",
        )
        FarmerProfile.objects.create(user=user, phone="9876543210")
        return user

    def test_registration_requires_csrf_and_stores_a_hashed_password(self):
        data = {
            "name": "Test Farmer",
            "phone": "9876543210",
            "email": "Farmer@example.com",
            "password": "Violet-harvest-field-97!",
        }
        rejected = self.client.post("/api/auth/register/", data, format="json")
        self.assertEqual(rejected.status_code, 403)

        response = self.client.post(
            "/api/auth/register/",
            data,
            format="json",
            **self.csrf_headers(),
        )

        self.assertEqual(response.status_code, 201)
        user = User.objects.get(email="farmer@example.com")
        self.assertTrue(user.check_password(data["password"]))
        self.assertNotEqual(user.password, data["password"])
        self.assertEqual(user.farmer_profile.phone, data["phone"])

    def test_login_restores_session_and_logout_clears_it(self):
        user = self.create_account()
        response = self.client.post(
            "/api/auth/login/",
            {"email": user.email, "password": "Violet-harvest-field-97!"},
            format="json",
            **self.csrf_headers(),
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["user"]["name"], "Test Farmer")
        self.assertEqual(self.client.get("/api/auth/me/").data["user"]["email"], user.email)

        logout_response = self.client.post(
            "/api/auth/logout/",
            {},
            format="json",
            **self.csrf_headers(),
        )

        self.assertEqual(logout_response.status_code, 200)
        self.assertIsNone(self.client.get("/api/auth/me/").data["user"])

    def test_registration_rejects_duplicate_email_and_mobile_number(self):
        self.create_account()
        data = {
            "name": "Another Farmer",
            "phone": "9876543210",
            "email": "FARMER@example.com",
            "password": "Violet-harvest-field-97!",
        }

        response = self.client.post(
            "/api/auth/register/",
            data,
            format="json",
            **self.csrf_headers(),
        )

        self.assertEqual(response.status_code, 400)
        self.assertEqual(User.objects.count(), 1)

    @patch("predictions.views.get_model")
    def test_authenticated_prediction_accepts_csrf_token(self, get_model):
        user = self.create_account()
        login = self.client.post(
            "/api/auth/login/",
            {"email": user.email, "password": "Violet-harvest-field-97!"},
            format="json",
            **self.csrf_headers(),
        )
        self.assertEqual(login.status_code, 200)

        payload = {
            "N": 90,
            "P": 42,
            "K": 43,
            "ph": 6.5,
            "temperature": 20.88,
            "humidity": 82,
            "rainfall": 202.94,
        }
        csrf = self.csrf_headers()
        get_model.return_value.predict.return_value = ["rice"]

        rejected = self.client.post(
            "/api/predict/",
            payload,
            format="json",
        )
        self.assertEqual(rejected.status_code, 403)

        response = self.client.post(
            "/api/predict/",
            payload,
            format="json",
            **csrf,
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["crop"], "rice")
