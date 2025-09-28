from portfolio_api.models import Project, Skill, Experience
from datetime import date

# Projects
demo_projects = [
    Project(title="AI Portfolio Website", description="A dynamic, AI-powered portfolio site.", link="https://yourdomain.com"),
    Project(title="Open Source CLI Tool", description="A command-line tool for developers.", link="https://github.com/yourrepo"),
    Project(title="Realtime Chat App", description="A web chat app with WebSockets.", link=""),
]

# Skills
demo_skills = [
    Skill(name="Python", proficiency="Expert"),
    Skill(name="Django", proficiency="Advanced"),
    Skill(name="React", proficiency="Intermediate"),
    Skill(name="PostgreSQL", proficiency="Advanced"),
]

# Experience
demo_experience = [
    Experience(company="Tech Corp", role="Backend Developer", description="Built scalable APIs.", start_date=date(2022,1,1), end_date=date(2023,6,1)),
    Experience(company="StartupX", role="Full Stack Engineer", description="Developed full-stack web apps.", start_date=date(2023,7,1), end_date=None),
]

for obj in demo_projects:
    obj.save()
for obj in demo_skills:
    obj.save()
for obj in demo_experience:
    obj.save()
print("Dummy data inserted.")
