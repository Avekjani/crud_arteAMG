from django.db import models

# Create your models here.
class Arte(models.Model):
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField()
    autor = models.CharField(max_length=100)
    fecha_creacion = models.DateField()


    def __str__(self):
        return self.nombre