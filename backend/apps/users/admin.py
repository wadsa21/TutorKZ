from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ("username", "email", "role", "city", "is_staff")
    list_filter = ("role", "is_staff", "preferred_language")
    fieldsets = UserAdmin.fieldsets + (
        ("TutorKZ", {"fields": ("role", "phone", "city", "preferred_language", "avatar")}),
    )
