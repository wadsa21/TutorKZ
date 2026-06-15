from django.contrib import admin

from .models import City, Goal, Subject


@admin.register(City)
class CityAdmin(admin.ModelAdmin):
    list_display = ("name", "name_kk")
    search_fields = ("name", "name_kk")


@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
    list_display = ("name", "name_kk", "slug")
    prepopulated_fields = {"slug": ("name",)}
    search_fields = ("name",)


@admin.register(Goal)
class GoalAdmin(admin.ModelAdmin):
    list_display = ("name", "name_kk", "slug")
    prepopulated_fields = {"slug": ("name",)}
