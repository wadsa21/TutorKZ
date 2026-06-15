from django.conf import settings
from django.db import models


class TutorProfile(models.Model):
    class Format(models.TextChoices):
        ONLINE = "online", "Онлайн"
        OFFLINE = "offline", "Офлайн"
        BOTH = "both", "Онлайн и офлайн"

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE,
        related_name="tutor_profile",
    )
    headline = models.CharField(max_length=160, verbose_name="Заголовок")
    bio = models.TextField(verbose_name="О себе")
    hourly_rate = models.PositiveIntegerField(verbose_name="Цена за час, ₸")
    experience_years = models.PositiveSmallIntegerField(default=0, verbose_name="Опыт, лет")

    city = models.ForeignKey(
        "catalog.City", null=True, blank=True, on_delete=models.SET_NULL,
        related_name="tutors", verbose_name="Город",
    )
    subjects = models.ManyToManyField(
        "catalog.Subject", related_name="tutors", verbose_name="Предметы",
    )
    goals = models.ManyToManyField(
        "catalog.Goal", related_name="tutors", blank=True, verbose_name="Цели",
    )

    teaches_in_kazakh = models.BooleanField(default=False, verbose_name="Преподаёт на казахском")
    teaches_in_russian = models.BooleanField(default=True, verbose_name="Преподаёт на русском")

    format = models.CharField(
        max_length=10, choices=Format.choices, default=Format.BOTH,
        verbose_name="Формат занятий",
    )
    is_verified = models.BooleanField(default=False, verbose_name="Верифицирован")
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-is_verified", "-created_at"]
        verbose_name = "Профиль репетитора"
        verbose_name_plural = "Профили репетиторов"

    def __str__(self) -> str:
        return f"{self.user} — {self.headline}"
