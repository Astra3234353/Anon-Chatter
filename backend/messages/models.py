from django.db import models

# Create your models here.

class Message(models.Model):
  text = models.CharField(max_length=80)
  user= models.CharField(default='Anonymous')
  created_at = models.DateTimeField(auto_now_add=True)
  updated_at = models.DateTimeField(auto_now=True)

  def __str__(self):
    return self.text
