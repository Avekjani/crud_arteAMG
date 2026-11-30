from django import forms
from .models import Arte
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.models import User

class ArteForm(forms.ModelForm):
    class Meta:
        model = Arte
        fields = ['nombre', 'descripcion', 'autor', 'fecha_creacion']

class RegistroForm(UserCreationForm):
       email = forms.EmailField(required=True)
       class Meta:
        model = User
        fields = ('username', 'email', 'password1', 'password2')
  
 