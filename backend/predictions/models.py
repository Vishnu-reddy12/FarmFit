from django.db import models
from django.conf import settings
from django.core.validators import RegexValidator


class FarmerProfile(models.Model):
    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="farmer_profile",
    )
    phone = models.CharField(
        max_length=10,
        unique=True,
        validators=[RegexValidator(r"^[0-9]{10}$", "Enter a 10-digit mobile number.")],
    )

    def __str__(self):
        return self.user.get_full_name() or self.user.email
