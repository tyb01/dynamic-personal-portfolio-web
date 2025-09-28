from django.core.management.base import BaseCommand
from portfolio_api.models import Project, Skill, Experience
from datetime import date

class Command(BaseCommand):
    help = 'Populate the database with dummy data for Project, Skill, and Experience.'

    def handle(self, *args, **kwargs):
        Project.objects.all().delete()
        Skill.objects.all().delete()
        Experience.objects.all().delete()

        demo_projects = [
            Project(title="AI Portfolio Website", description="A dynamic, AI-powered portfolio site.", link="https://yourdomain.com"),
            Project(title="Open Source CLI Tool", description="A command-line tool for developers.", link="https://github.com/yourrepo"),
            Project(title="Realtime Chat App", description="A web chat app with WebSockets.", link=""),
        ]
        Project.objects.bulk_create(demo_projects)

        demo_skills = [
            Skill(name="Python", proficiency="Expert"),
            Skill(name="Django", proficiency="Advanced"),
            Skill(name="React", proficiency="Intermediate"),
            Skill(name="PostgreSQL", proficiency="Advanced"),
        ]
        Skill.objects.bulk_create(demo_skills)

        demo_experience = [
            Experience(company="Tech Corp", role="Backend Developer", description="Built scalable APIs.", start_date=date(2022,1,1), end_date=date(2023,6,1)),
            Experience(company="StartupX", role="Full Stack Engineer", description="Developed full-stack web apps.", start_date=date(2023,7,1), end_date=None),
        ]
        Experience.objects.bulk_create(demo_experience)

        self.stdout.write(self.style.SUCCESS('Dummy data inserted.'))
