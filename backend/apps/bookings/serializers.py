from rest_framework import serializers

from .models import Booking


class BookingSerializer(serializers.ModelSerializer):
    tutor_name = serializers.SerializerMethodField()
    student_name = serializers.SerializerMethodField()
    subject_name = serializers.CharField(source="subject.name", read_only=True)
    room_url = serializers.CharField(read_only=True)

    class Meta:
        model = Booking
        fields = (
            "id", "student", "student_name", "tutor", "tutor_name",
            "subject", "subject_name", "start_time", "duration_minutes",
            "format", "status", "note", "room_url", "created_at",
        )
        read_only_fields = ("student", "status", "created_at")

    def get_tutor_name(self, obj) -> str:
        return obj.tutor.user.get_full_name() or obj.tutor.user.username

    def get_student_name(self, obj) -> str:
        return obj.student.get_full_name() or obj.student.username

    def create(self, validated_data):
        validated_data["student"] = self.context["request"].user
        return super().create(validated_data)
