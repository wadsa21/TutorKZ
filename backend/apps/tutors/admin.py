from django.contrib import admin

from .models import TutorProfile


@admin.register(TutorProfile)
class TutorProfileAdmin(admin.ModelAdmin):
    list_display = ("user", "headline", "hourly_rate", "city", "is_verified")
    list_filter = ("is_verified", "format", "city", "teaches_in_kazakh", "teaches_in_russian")
    list_editable = ("is_verified",)
    search_fields = ("headline", "bio", "user__username")
    filter_horizontal = ("subjects", "goals")
    autocomplete_fields = ("user", "city")
