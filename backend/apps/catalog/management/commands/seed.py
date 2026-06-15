"""Заполняет БД демо-данными: города, предметы, цели и репетиторов."""
import random

from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand
from django.utils.text import slugify

from apps.catalog.models import City, Goal, Subject
from apps.reviews.models import Review
from apps.tutors.models import TutorProfile

User = get_user_model()

CITIES = [
    ("Алматы", "Алматы"),
    ("Астана", "Астана"),
    ("Шымкент", "Шымкент"),
    ("Караганда", "Қарағанды"),
    ("Актобе", "Ақтөбе"),
    ("Тараз", "Тараз"),
    ("Павлодар", "Павлодар"),
    ("Усть-Каменогорск", "Өскемен"),
]

SUBJECTS = [
    ("Математика", "Математика"),
    ("Физика", "Физика"),
    ("Химия", "Химия"),
    ("Биология", "Биология"),
    ("История Казахстана", "Қазақстан тарихы"),
    ("Английский язык", "Ағылшын тілі"),
    ("Казахский язык", "Қазақ тілі"),
    ("Русский язык", "Орыс тілі"),
    ("Информатика", "Информатика"),
    ("География", "География"),
]

GOALS = [
    ("Подготовка к ЕНТ", "ҰБТ-ға дайындық"),
    ("Олимпиады", "Олимпиадалар"),
    ("Школьная программа", "Мектеп бағдарламасы"),
    ("Подготовка к поступлению", "Түсуге дайындық"),
]

FIRST = ["Айдос", "Дана", "Ерлан", "Жанна", "Нурлан", "Аружан", "Тимур", "Камила", "Бекзат", "Сауле"]
LAST = ["Сериков", "Ахметова", "Касымов", "Нурланова", "Оспанов", "Жумабекова", "Алиев", "Сагынтаева"]


class Command(BaseCommand):
    help = "Заполняет БД демо-данными TutorKZ"

    def handle(self, *args, **options):
        cities = [
            City.objects.get_or_create(name=n, defaults={"name_kk": kk})[0]
            for n, kk in CITIES
        ]
        subjects = [
            Subject.objects.get_or_create(
                name=n, defaults={"name_kk": kk, "slug": slugify(n, allow_unicode=True)}
            )[0]
            for n, kk in SUBJECTS
        ]

        goals = []
        for n, kk in GOALS:
            g, _ = Goal.objects.get_or_create(
                name=n, defaults={"name_kk": kk, "slug": slugify(n, allow_unicode=True)}
            )
            goals.append(g)

        self.stdout.write(self.style.SUCCESS(
            f"Справочники: {len(cities)} городов, {len(subjects)} предметов, {len(goals)} целей"
        ))

        created = 0
        for i in range(24):
            username = f"tutor{i+1}"
            if User.objects.filter(username=username).exists():
                continue
            user = User.objects.create_user(
                username=username,
                password="demo12345",
                first_name=random.choice(FIRST),
                last_name=random.choice(LAST),
                role=User.Role.TUTOR,
                city=random.choice(cities),
            )
            subj = random.sample(subjects, k=random.randint(1, 3))
            profile = TutorProfile.objects.create(
                user=user,
                headline=f"Репетитор по {subj[0].name.lower()}",
                bio=(
                    "Помогаю школьникам полюбить предмет и подготовиться к экзаменам. "
                    "Индивидуальный подход, понятные объяснения, реальный результат."
                ),
                hourly_rate=random.choice([2500, 3000, 4000, 5000, 6000, 8000]),
                experience_years=random.randint(1, 15),
                city=user.city,
                teaches_in_kazakh=random.choice([True, False]),
                teaches_in_russian=True,
                format=random.choice([f for f, _ in TutorProfile.Format.choices]),
                is_verified=random.random() > 0.4,
            )
            profile.subjects.set(subj)
            profile.goals.set(random.sample(goals, k=random.randint(1, 2)))
            created += 1

        self._seed_reviews()
        self.stdout.write(self.style.SUCCESS(f"Создано репетиторов: {created}"))
        self.stdout.write(self.style.SUCCESS("Готово! Логин любого: tutorN / demo12345"))

    def _seed_reviews(self):
        students = []
        for i in range(6):
            u, _ = User.objects.get_or_create(
                username=f"student{i+1}",
                defaults={"first_name": random.choice(FIRST), "role": User.Role.STUDENT},
            )
            u.set_password("demo12345")
            u.save()
            students.append(u)

        for profile in TutorProfile.objects.all():
            for student in random.sample(students, k=random.randint(0, 4)):
                Review.objects.get_or_create(
                    tutor=profile, author=student,
                    defaults={
                        "rating": random.randint(3, 5),
                        "comment": random.choice([
                            "Отличный преподаватель, всё понятно!",
                            "Сын подтянул оценки за пару месяцев.",
                            "Рекомендую, очень терпеливый.",
                            "Хорошо готовит к ЕНТ.",
                            "",
                        ]),
                    },
                )
