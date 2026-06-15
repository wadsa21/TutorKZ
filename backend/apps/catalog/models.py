from django.db import models


class City(models.Model):
    name = models.CharField(max_length=100, unique=True, verbose_name="Название")
    name_kk = models.CharField(max_length=100, blank=True, verbose_name="Атауы (қазақша)")

    class Meta:
        ordering = ["name"]
        verbose_name = "Город"
        verbose_name_plural = "Города"

    def __str__(self) -> str:
        return self.name


class Subject(models.Model):
    name = models.CharField(max_length=100, unique=True, verbose_name="Название")
    name_kk = models.CharField(max_length=100, blank=True, verbose_name="Атауы (қазақша)")
    slug = models.SlugField(max_length=120, unique=True, allow_unicode=True)

    class Meta:
        ordering = ["name"]
        verbose_name = "Предмет"
        verbose_name_plural = "Предметы"

    def __str__(self) -> str:
        return self.name


class Goal(models.Model):
    """Цель обучения: ЕНТ, олимпиада, школьная программа и т.д."""

    name = models.CharField(max_length=100, unique=True, verbose_name="Название")
    name_kk = models.CharField(max_length=100, blank=True, verbose_name="Атауы (қазақша)")
    slug = models.SlugField(max_length=120, unique=True, allow_unicode=True)

    class Meta:
        ordering = ["name"]
        verbose_name = "Цель"
        verbose_name_plural = "Цели"

    def __str__(self) -> str:
        return self.name
