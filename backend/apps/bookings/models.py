import uuid

from django.conf import settings
from django.db import models


class Booking(models.Model):
    class Status(models.TextChoices):
        PENDING = "pending", "Ожидает подтверждения"
        CONFIRMED = "confirmed", "Подтверждено"
        CANCELLED = "cancelled", "Отменено"
        COMPLETED = "completed", "Завершено"

    class Format(models.TextChoices):
        ONLINE = "online", "Онлайн"
        OFFLINE = "offline", "Офлайн"

    student = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name="bookings",
    )
    tutor = models.ForeignKey(
        "tutors.TutorProfile", on_delete=models.CASCADE, related_name="bookings",
    )
    subject = models.ForeignKey(
        "catalog.Subject", null=True, blank=True, on_delete=models.SET_NULL,
    )
    start_time = models.DateTimeField(verbose_name="Начало занятия")
    duration_minutes = models.PositiveSmallIntegerField(default=60)
    format = models.CharField(max_length=10, choices=Format.choices, default=Format.ONLINE)
    status = models.CharField(
        max_length=12, choices=Status.choices, default=Status.PENDING,
    )
    note = models.TextField(blank=True, verbose_name="Комментарий")
    room_id = models.UUIDField(default=uuid.uuid4, editable=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-start_time"]
        verbose_name = "Бронирование"
        verbose_name_plural = "Бронирования"

    @property
    def room_url(self) -> str:
        """Ссылка на встроенный видеозвонок (онлайн-формат)."""
        return f"/call/{self.room_id}"

    def __str__(self) -> str:
        return f"{self.student} → {self.tutor} @ {self.start_time:%d.%m %H:%M}"
