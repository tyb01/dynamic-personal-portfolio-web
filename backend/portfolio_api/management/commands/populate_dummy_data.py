from django.core.management.base import BaseCommand
from portfolio_api.models import About, Project, Skill, Experience
from django.utils import timezone

class Command(BaseCommand):
    help = 'Populate all tables with dummy data for development.'

    def handle(self, *args, **kwargs):
        # About
        if not About.objects.exists():
            About.objects.create(
                name='Jane Doe',
                profile_pic='https://randomuser.me/api/portraits/women/44.jpg',
                intro='Hi, I am Jane Doe, a passionate software engineer.',
                about='Experienced in building scalable web apps.',
                about_me='I love coding, teaching, and open source.',
                summary='Full Stack Developer | Python | React',
                education='B.Sc. Computer Science, MIT',
                contact_email='jane.doe@example.com',
                linkedin='https://linkedin.com/in/janedoe',
                github='https://github.com/janedoe',
            )
            self.stdout.write(self.style.SUCCESS('Dummy About created.'))
        else:
            self.stdout.write(self.style.WARNING('About table already has data.'))

        # Projects
        if not Project.objects.exists():
            Project.objects.create(
                title='AI Portfolio Website',
                description='A portfolio site with AI-powered features.',
                link='https://github.com/janedoe/ai-portfolio',
            )
            Project.objects.create(
                title='E-commerce Platform',
                description='A scalable e-commerce backend.',
                link='https://github.com/janedoe/ecommerce',
            )
            self.stdout.write(self.style.SUCCESS('Dummy Projects created.'))
        else:
            self.stdout.write(self.style.WARNING('Project table already has data.'))

        # Skills
        if not Skill.objects.exists():
            Skill.objects.create(name='Python', proficiency='Expert')
            Skill.objects.create(name='React', proficiency='Advanced')
            Skill.objects.create(name='Django', proficiency='Advanced')
            Skill.objects.create(name='TypeScript', proficiency='Intermediate')
            self.stdout.write(self.style.SUCCESS('Dummy Skills created.'))
        else:
            self.stdout.write(self.style.WARNING('Skill table already has data.'))

        # Experience
        if not Experience.objects.exists():
            Experience.objects.create(
                company='Tech Solutions',
                role='Software Engineer',
                description='Worked on web and AI projects.',
                start_date=timezone.now().date(),
                end_date=None,
            )
            Experience.objects.create(
                company='InnovateX',
                role='Backend Developer',
                description='Built scalable APIs and microservices.',
                start_date=timezone.now().date(),
                end_date=None,
            )
            self.stdout.write(self.style.SUCCESS('Dummy Experience created.'))
        else:
            self.stdout.write(self.style.WARNING('Experience table already has data.'))

        self.stdout.write(self.style.SUCCESS('All dummy data populated!'))
