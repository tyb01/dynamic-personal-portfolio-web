from django.db import models

class About(models.Model):
	name = models.CharField(max_length=200)
	profile_pic = models.URLField(blank=True)
	intro = models.TextField(blank=True)
	about = models.TextField()
	summary = models.TextField(blank=True)
	education = models.CharField(max_length=300, blank=True)
	contact_email = models.EmailField(blank=True)
	linkedin = models.URLField(blank=True)
	github = models.URLField(blank=True)
	updated_at = models.DateTimeField(auto_now=True)

	def __str__(self):
		return self.name
from django.db import models

class Project(models.Model):
	title = models.CharField(max_length=200)
	description = models.TextField()
	link = models.URLField(blank=True)
	created_at = models.DateTimeField(auto_now_add=True)
	updated_at = models.DateTimeField(auto_now=True)

	def __str__(self):
		return self.title

class Skill(models.Model):
	name = models.CharField(max_length=100)
	proficiency = models.CharField(max_length=100, blank=True)

	def __str__(self):
		return self.name

class Experience(models.Model):
	company = models.CharField(max_length=200)
	role = models.CharField(max_length=200)
	description = models.TextField(blank=True)
	start_date = models.DateField()
	end_date = models.DateField(null=True, blank=True)

	def __str__(self):
		return f"{self.role} at {self.company}"
