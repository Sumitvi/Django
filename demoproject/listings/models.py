from django.db import models

# Create your models here.




class PG(models.Model):
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    available_rooms = models.IntegerField()

    def __str__(self):
        return self.name