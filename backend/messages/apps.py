from django.apps import AppConfig


class MessagesConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'messages'
    # Django's built-in 'django.contrib.messages' app uses the label 'messages'.
    # That causes a duplicate app label error when this app's default label
    # (derived from the last part of `name`) is also 'messages'. Set a unique
    # label so Django can register both apps concurrently.
    label = 'chat_messages'
