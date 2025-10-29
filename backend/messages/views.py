from rest_framework import generics
from .models import Message
from api.serializers import MessageSerializer


# Create your views here.

class MessageView(generics.ListCreateAPIView):
  queryset = Message.objects.all()
  serializer_class = MessageSerializer
