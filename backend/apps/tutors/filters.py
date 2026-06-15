import django_filters as filters

from .models import TutorProfile


class TutorFilter(filters.FilterSet):
    subject = filters.CharFilter(field_name="subjects__slug")
    goal = filters.CharFilter(field_name="goals__slug")
    city = filters.NumberFilter(field_name="city_id")
    min_price = filters.NumberFilter(field_name="hourly_rate", lookup_expr="gte")
    max_price = filters.NumberFilter(field_name="hourly_rate", lookup_expr="lte")
    language = filters.CharFilter(method="filter_language")
    verified = filters.BooleanFilter(field_name="is_verified")

    class Meta:
        model = TutorProfile
        fields = ["subject", "goal", "city", "format", "verified"]

    def filter_language(self, queryset, name, value):
        if value == "kk":
            return queryset.filter(teaches_in_kazakh=True)
        if value == "ru":
            return queryset.filter(teaches_in_russian=True)
        return queryset
