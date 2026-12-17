import uuid

from django.contrib.auth import authenticate, get_user_model, login, logout
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.middleware.csrf import get_token
from django.db import transaction
from django.views.decorators.csrf import ensure_csrf_cookie
from rest_framework import serializers, status
from rest_framework.authentication import SessionAuthentication
from rest_framework.decorators import (
    api_view,
    authentication_classes,
    permission_classes,
)
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import FarmerProfile

User = get_user_model()


class CsrfEnforcedSessionAuthentication(SessionAuthentication):
    def authenticate(self, request):
        self.enforce_csrf(request)
        return super().authenticate(request)


class RegistrationSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=80, trim_whitespace=True)
    phone = serializers.RegexField(r"^[0-9]{10}$")
    email = serializers.EmailField(max_length=254)
    password = serializers.CharField(min_length=8, write_only=True, trim_whitespace=False)

    def validate_email(self, value):
        email = value.strip().lower()
        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError("An account with this email already exists.")
        return email

    def validate_phone(self, value):
        if FarmerProfile.objects.filter(phone=value).exists():
            raise serializers.ValidationError("An account with this mobile number already exists.")
        return value

    def validate(self, attrs):
        candidate = User(
            username=uuid.uuid4().hex,
            email=attrs["email"],
            first_name=attrs["name"],
        )
        try:
            validate_password(attrs["password"], user=candidate)
        except ValidationError as error:
            raise serializers.ValidationError({"password": error.messages}) from error
        return attrs


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField(max_length=254)
    password = serializers.CharField(write_only=True, trim_whitespace=False)


def serialize_user(user):
    try:
        profile = user.farmer_profile
    except FarmerProfile.DoesNotExist:
        profile = None
    return {
        "name": user.get_full_name() or user.email,
        "email": user.email,
        "phone": profile.phone if profile else "",
    }


@ensure_csrf_cookie
@api_view(["GET"])
@permission_classes([AllowAny])
def csrf_token(request):
    return Response({"csrfToken": get_token(request)})


@api_view(["POST"])
@authentication_classes([CsrfEnforcedSessionAuthentication])
@permission_classes([AllowAny])
def register_user(request):
    serializer = RegistrationSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    values = serializer.validated_data
    with transaction.atomic():
        user = User.objects.create_user(
            username=uuid.uuid4().hex,
            email=values["email"],
            first_name=values["name"],
            password=values["password"],
        )
        FarmerProfile.objects.create(user=user, phone=values["phone"])
    return Response({"user": serialize_user(user)}, status=status.HTTP_201_CREATED)


@api_view(["POST"])
@authentication_classes([CsrfEnforcedSessionAuthentication])
@permission_classes([AllowAny])
def login_user(request):
    serializer = LoginSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)
    email = serializer.validated_data["email"].strip().lower()
    password = serializer.validated_data["password"]
    account = User.objects.filter(email__iexact=email).first()
    user = (
        authenticate(
            request=request._request,
            username=account.username,
            password=password,
        )
        if account
        else None
    )
    if user is None:
        return Response(
            {"detail": "Email or password is incorrect."},
            status=status.HTTP_400_BAD_REQUEST,
        )
    login(request._request, user)
    return Response({"user": serialize_user(user)})


@api_view(["GET"])
@permission_classes([AllowAny])
def current_user(request):
    if not request.user.is_authenticated:
        return Response({"user": None})
    return Response({"user": serialize_user(request.user)})


@api_view(["POST"])
@authentication_classes([CsrfEnforcedSessionAuthentication])
@permission_classes([AllowAny])
def logout_user(request):
    logout(request._request)
    return Response({"detail": "Logged out."})
