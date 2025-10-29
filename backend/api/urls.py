from django.urls import path
from messages.views import MessageView

urlpatterns = [
  path('message/', MessageView.as_view())
]