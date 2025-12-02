from django.urls import path
from . import views

urlpatterns = [
    path('', views.home),path('site/',views.message),
    path('register/', views.registerdata),
    path('message/', views.message),
    path('login/', views.login),
    path('file/', views.file),
    path('get/',views.getalldata),
    path('del/',views.deletedata),
    path('upd/',views.updatedata)


]