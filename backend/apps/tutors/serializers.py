from rest_framework import serializers

from apps.catalog.models import Goal, Subject
from apps.catalog.serializers import GoalSerializer, SubjectSerializer

from .models import TutorProfile


class TutorListSerializer(serializers.ModelSerializer):
    full_name = serializers.SerializerMethodField()
    avatar = serializers.ImageField(source="user.avatar", read_only=True)
    city_name = serializers.CharField(source="city.name", read_only=True)
    subjects = SubjectSerializer(many=True, read_only=True)
    rating = serializers.FloatField(read_only=True)
    reviews_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = TutorProfile
        fields = (
            "id", "full_name", "avatar", "headline", "hourly_rate",
            "experience_years", "city_name", "subjects", "format",
            "is_verified", "teaches_in_kazakh", "teaches_in_russian",
            "rating", "reviews_count",
        )

    def get_full_name(self, obj) -> str:
        return obj.user.get_full_name() or obj.user.username


class TutorDetailSerializer(TutorListSerializer):
    goals = GoalSerializer(many=True, read_only=True)
    user_id = serializers.IntegerField(source="user.id", read_only=True)

    class Meta(TutorListSerializer.Meta):
        fields = TutorListSerializer.Meta.fields + ("bio", "goals", "user_id")


class TutorWriteSerializer(serializers.ModelSerializer):
    subjects = serializers.PrimaryKeyRelatedField(
        many=True, queryset=Subject.objects.all(),
    )
    goals = serializers.PrimaryKeyRelatedField(
        many=True, queryset=Goal.objects.all(), required=False,
    )

    class Meta:
        model = TutorProfile
        fields = (
            "headline", "bio", "hourly_rate", "experience_years", "city",
            "subjects", "goals", "teaches_in_kazakh", "teaches_in_russian",
            "format",
        )

    def create(self, validated_data):
        validated_data["user"] = self.context["request"].user
        return super().create(validated_data)
