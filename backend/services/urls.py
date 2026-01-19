from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    ServiceViewSet,
    ServiceApplicationViewSet,
    PaymentViewSet,
    ContactMessageViewSet
)

router = DefaultRouter()
router.register(r'services', ServiceViewSet)
router.register(r'applications', ServiceApplicationViewSet)
router.register(r'payments', PaymentViewSet)
router.register(r'contact', ContactMessageViewSet)

urlpatterns = [
    path('', include(router.urls)),
]