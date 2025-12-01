from django.db import models
from django.core.validators import MinValueValidator,MaxValueValidator

class loginform (models.Model):
     firstname=models.CharField(max_length=100)
     lastname=models.CharField(max_length=100)  
     email=models.EmailField(unique=True)
     password=models.CharField(max_length=100)
     confirmpassword=models.CharField(max_length=100)
     regno=models.CharField(max_length=100)
     phoneno=models.CharField(max_length=100)
     address=models.TextField()



class feedbackform(models.Model):
     regno=models.CharField(max_length=100)
     firstname=models.CharField(max_length=100)
     lastname=models.CharField(max_length=100)
     email=models.EmailField(unique=True,max_length=100)
     phoneno=models.CharField(max_length=100)
     rating=models.IntegerField(validators=[MinValueValidator(1),MaxValueValidator(5)])
     comment=models.TextField()



class fileupload(models.Model):
      email=models.EmailField(unique=True)
      queries=models.TextField()
      documentation=models.FileField(upload_to="doc/",blank=True,null=True)
      image=models.ImageField("img",blank=True,null=True)
      medialink=models.URLField(max_length=100)