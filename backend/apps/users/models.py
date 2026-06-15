from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """Custom user — может быть учеником или репетитором."""

    class Role(models.TextChoices):
        STUDENT = "student", "Ученик"
        TUTOR = "tutor", "Репетитор"

    class Language(models.TextChoices):
        KAZAKH = "kk", "Қазақша"
        RUSSIAN = "ru", "Русский"

    role = models.CharField(
        max_length=20, choices=Role.choices, default=Role.STUDENT,
        verbose_name="Роль",
    )
    phone = models.CharField(max_length=20, blank=True, verbose_name="Телефон")
    city = models.ForeignKey(
        "catalog.City", null=True, blank=True, on_delete=models.SET_NULL,
        related_name="users", verbose_name="Город",
    )
    preferred_language = models.CharField(
        max_length=5, choices=Language.choices, default=Language.RUSSIAN,
        verbose_name="Язык интерфейса",
    )
    avatar = models.ImageField(upload_to="avatars/", blank=True, null=True)

    class Meta:
        verbose_name = "Пользователь"
        verbose_name_plural = "Пользователи"

    @property
    def is_tutor(self) -> bool:
        return self.role == self.Role.TUTOR

    def __str__(self) -> str:
        return self.get_full_name() or self.username
