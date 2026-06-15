from django.db.models import Q
from rest_framework import permissions, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response

from .models import Booking
from .serializers import BookingSerializer


class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    permission_classes = [permissions.IsAuthenticated]
    filterset_fields = ["status", "format"]

    def get_queryset(self):
        user = self.request.user
        return (
            Booking.objects.select_related("tutor__user", "student", "subject")
            .filter(Q(student=user) | Q(tutor__user=user))
        )

    def _set_status(self, request, pk, status_value):
        booking = self.get_object()
        if booking.tutor.user_id != request.user.id:
            return Response({"detail": "Только репетитор может менять статус."}, status=403)
        booking.status = status_value
        booking.save(update_fields=["status"])
        return Response(BookingSerializer(booking).data)

    @action(detail=True, methods=["post"])
    def confirm(self, request, pk=None):
        return self._set_status(request, pk, Booking.Status.CONFIRMED)

    @action(detail=True, methods=["post"])
    def cancel(self, request, pk=None):
        return self._set_status(request, pk, Booking.Status.CANCELLED)

    @action(detail=True, methods=["post"])
    def complete(self, request, pk=None):
        return self._set_status(request, pk, Booking.Status.COMPLETED)
