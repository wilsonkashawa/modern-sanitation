from django.test import TestCase
from .models import Service


class ServiceModelTest(TestCase):
    def setUp(self):
        self.service = Service.objects.create(
            name='Test Service',
            description='Test Description',
            price=99.99
        )

    def test_service_creation(self):
        self.assertTrue(isinstance(self.service, Service))
        self.assertEqual(self.service.name, 'Test Service')
