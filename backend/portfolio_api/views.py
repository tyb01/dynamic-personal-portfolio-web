from rest_framework import viewsets
from .models import Project, Skill, Experience, About
from .serializers import ProjectSerializer, SkillSerializer, ExperienceSerializer, AboutSerializer
class AboutViewSet(viewsets.ModelViewSet):
	queryset = About.objects.all().order_by('-updated_at')
	serializer_class = AboutSerializer

class ProjectViewSet(viewsets.ModelViewSet):
	queryset = Project.objects.all().order_by('-created_at')
	serializer_class = ProjectSerializer

class SkillViewSet(viewsets.ModelViewSet):
	queryset = Skill.objects.all()
	serializer_class = SkillSerializer

class ExperienceViewSet(viewsets.ModelViewSet):
	queryset = Experience.objects.all().order_by('-start_date')
	serializer_class = ExperienceSerializer
