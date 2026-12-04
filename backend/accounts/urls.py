from django.urls import path
from rest_framework import routers
from . import api

urlpatterns = [
    path("countries/", api.ListCountries.as_view())
]

router = routers.DefaultRouter()
router.register("", api.UserViewSet)
urlpatterns += router.urls
