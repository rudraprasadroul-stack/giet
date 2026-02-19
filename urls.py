from django.contrib import admin
from django.urls import path, include
from api import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('script.js', views.serve_script, name='script'),
    path('api/', include('api.urls')),
    path('dashboard/', views.home, name='dashboard'),
    path('', views.login_page, name='login_page'),
]