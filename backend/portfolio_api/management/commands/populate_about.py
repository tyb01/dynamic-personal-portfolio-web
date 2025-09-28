from django.core.management.base import BaseCommand
from portfolio_api.models import About

class Command(BaseCommand):
    help = 'Populate the database with dummy About data.'

    def handle(self, *args, **kwargs):
        About.objects.all().delete()
        About.objects.create(
            name="Muhammad Tayyab",
            profile_pic="/profile.jpg",  # Place your image in frontend/public/profile.jpg
            intro="Welcome to my portfolio! I am a creative developer passionate about building unique, interactive, and AI-powered web experiences.",
            about="A Data Science student at PUCIT with a strong foundation in programming, backend development, and AI-driven solutions. Skilled in problem-solving, algorithms, and collaboration — aiming to grow and contribute to impactful tech projects.",
            about_me="This is the About Me field. You can write a detailed bio or story about yourself here. It will be shown in the About section.",
            summary="Backend-focused developer with experience in Django, Python, Langchain, and AI/ML · Skilled in REST APIs, Databases, OOP, Git, and DSA · Passionate about solving real-world problems through code",
            education="Pursuing Bachelors in Data Science – PUCIT Lahore",
            contact_email="tyb3122@gmail.com",
            linkedin="https://www.linkedin.com/in/muhammad-tayyab-42792a262/",
        )
        self.stdout.write(self.style.SUCCESS('Dummy About data inserted.'))
