from rest_framework import serializers

from .models import Review


class ReviewSerializer(serializers.ModelSerializer):
    author_name = serializers.SerializerMethodField()

    class Meta:
        model = Review
        fields = ("id", "tutor", "author", "author_name", "rating", "comment", "created_at")
        read_only_fields = ("author", "created_at")

    def get_author_name(self, obj) -> str:
        return obj.author.get_full_name() or obj.author.username

    def create(self, validated_data):
        validated_data["author"] = self.context["request"].user
        return super().create(validated_data)
