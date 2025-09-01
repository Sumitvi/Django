from django.shortcuts import render

# Create your views here.

from rest_framework import viewsets
from .models import PG
from .serializers import PGSerializer

class PGViewSet(viewsets.ModelViewSet):
    queryset = PG.objects.all()
    serializer_class = PGSerializer

