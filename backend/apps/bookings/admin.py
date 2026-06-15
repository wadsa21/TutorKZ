from django.contrib import admin

from .models import Booking


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ("student", "tutor", "start_time", "format", "status")
    list_filter = ("status", "format")
    date_hierarchy = "start_time"
