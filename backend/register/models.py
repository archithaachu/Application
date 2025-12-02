from django.db import models

class RegisterForm(models.Model):
    firstname=models.CharField(max_length=100,null=True)
    lastname=models.CharField(max_length=100,null=True)
    email=models.EmailField(unique=True,null=True)
    password=models.CharField(max_length=100,null=True)
    confirmpassword=models.CharField(max_length=100,null=True)
    registernumber=models.CharField(max_length=100,null=True)
    phonenumber=models.CharField(max_length=100,null=True)
    address=models.TextField(max_length=100,null=True)

class Fileupload(models.Model):
    email=models.EmailField(unique=True)
    queries=models.TextField(max_length=100)
    documentation=models.FileField(upload_to="doc/",blank=True,null=True)
    image=models.ImageField(upload_to="img/",blank=True,null=True)
    medialink=models.URLField(max_length=300,blank=True,null=True)