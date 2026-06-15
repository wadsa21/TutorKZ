from rest_framework.routers import DefaultRouter

from .views import CityViewSet, GoalViewSet, SubjectViewSet

router = DefaultRouter()
router.register("cities", CityViewSet)
router.register("subjects", SubjectViewSet)
router.register("goals", GoalViewSet)

urlpatterns = router.urls
