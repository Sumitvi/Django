from rest_framework import serializers
from .models import PG

class PGSerializer(serializers.ModelSerializer):
    class Meta:
        model = PG
        fields = '__all__'

