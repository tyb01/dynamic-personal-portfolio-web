from django.contrib import admin
from .models import Project, Skill, Experience, About

@admin.register(About)
class AboutAdmin(admin.ModelAdmin):
	list_display = ("name", "contact_email", "linkedin", "github")
	search_fields = ("name", "contact_email", "linkedin", "github")

admin.site.register(Project)
admin.site.register(Skill)
admin.site.register(Experience)
