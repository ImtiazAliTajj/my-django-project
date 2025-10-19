from django.urls import path
from . import views

urlpatterns = [
    path('', views.home_view, name='home'),
    path('about/', views.about_view, name='about'),
    path('register_download/', views.register_download, name='register_download'),
    path('download_project/', views.download_project, name='download_project'),
]
