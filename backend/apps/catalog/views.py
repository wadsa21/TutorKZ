from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page
from rest_framework import permissions, viewsets

from .models import City, Goal, Subject
from .serializers import CitySerializer, GoalSerializer, SubjectSerializer

CACHE_TTL = 60 * 30  # 30 минут — справочники меняются редко


@method_decorator(cache_page(CACHE_TTL), name="list")
class CityViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = City.objects.all()
    serializer_class = CitySerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = None


@method_decorator(cache_page(CACHE_TTL), name="list")
class SubjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = None


@method_decorator(cache_page(CACHE_TTL), name="list")
class GoalViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Goal.objects.all()
    serializer_class = GoalSerializer
    permission_classes = [permissions.AllowAny]
    pagination_class = None
