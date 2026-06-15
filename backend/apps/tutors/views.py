from django.db.models import Avg, Count
from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .filters import TutorFilter
from .models import TutorProfile
from .serializers import (
    TutorDetailSerializer,
    TutorListSerializer,
    TutorWriteSerializer,
)


class IsOwnerOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.user_id == request.user.id


class TutorViewSet(viewsets.ModelViewSet):
    filterset_class = TutorFilter
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]
    search_fields = ["headline", "bio", "user__first_name", "user__last_name"]
    ordering_fields = ["hourly_rate", "rating", "experience_years", "created_at"]
    ordering = ["-is_verified", "-rating"]

    def get_queryset(self):
        return (
            TutorProfile.objects.select_related("user", "city")
            .prefetch_related("subjects", "goals")
            .annotate(
                rating=Avg("reviews__rating"),
                reviews_count=Count("reviews", distinct=True),
            )
        )

    def get_serializer_class(self):
        if self.action in ("create", "update", "partial_update"):
            return TutorWriteSerializer
        if self.action == "retrieve":
            return TutorDetailSerializer
        return TutorListSerializer

    @action(detail=False, methods=["get"], permission_classes=[permissions.IsAuthenticated])
    def me(self, request):
        profile = self.get_queryset().filter(user=request.user).first()
        if profile is None:
            return Response({"detail": "Профиль репетитора не создан."}, status=404)
        return Response(TutorDetailSerializer(profile, context={"request": request}).data)
