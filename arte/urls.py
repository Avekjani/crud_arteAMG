from django.urls import path
from arte import views
from django.contrib.auth import views as auth_views

urlpatterns = [
    # NUEVO: Ruta directa hacia index dentro de /arte/index/ (además de la raíz '')
    path('index/', views.index, name='arte_index'),
    path('', views.arte_list, name='arte_list'),
    path('new/', views.create_arte, name='create_arte'),
    path('delete/<int:pk>/', views.delete_arte, name='delete_arte'),
    path('edit/<int:pk>/', views.update_arte, name='update_arte'),
    path('pdf/', views.generar_pdf_arte, name='generar_pdf_arte'),
    path('login/', auth_views.LoginView.as_view(), name='login'),
    path('logout/', views.logout_view, name='logout'),
    path('register/', views.register, name='register'),
    
]