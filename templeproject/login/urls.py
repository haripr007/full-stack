from django.urls import path
from . import views
urlpatterns=[
    path('Welcomeon/',views.showdata),
    path("data/",views.logindata),
    path("login/",views.login),
    path("file/",views.fileup),
    path("get/",views.getalldata),
    path("del/",views.deletedata),
    path("put/",views.updateuser)
]