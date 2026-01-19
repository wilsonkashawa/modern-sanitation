from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Service, ServiceApplication, Payment, ContactMessage


class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = '__all__'


class ServiceApplicationSerializer(serializers.ModelSerializer):
    service_name = serializers.CharField(source='service.name', read_only=True)
    service_category = serializers.CharField(source='service.category', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    
    class Meta:
        model = ServiceApplication
        fields = [
            'id', 'customer_name', 'customer_email', 'customer_phone', 'customer_address',
            'service', 'service_name', 'service_category', 'property_type', 
            'preferred_date', 'preferred_time', 'additional_notes',
            'status', 'status_display', 'assigned_to', 'admin_notes',
            'created_at', 'updated_at', 'reviewed_at', 'completed_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'reviewed_at', 'completed_at']


class ServiceApplicationCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = ServiceApplication
        fields = [
            'customer_name', 'customer_email', 'customer_phone', 'customer_address',
            'service', 'property_type', 'preferred_date', 'preferred_time', 'additional_notes'
        ]


class PaymentSerializer(serializers.ModelSerializer):
    application_details = ServiceApplicationSerializer(source='application', read_only=True)
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    payment_method_display = serializers.CharField(source='get_payment_method_display', read_only=True)
    
    class Meta:
        model = Payment
        fields = [
            'id', 'application', 'application_details', 'amount', 
            'payment_method', 'payment_method_display', 'status', 'status_display',
            'transaction_id', 'payment_gateway', 'gateway_response',
            'created_at', 'updated_at', 'completed_at', 'notes'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'completed_at']


class PaymentCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['application', 'amount', 'payment_method', 'transaction_id', 'payment_gateway']


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = [
            'id', 'name', 'email', 'phone', 'subject', 'message',
            'is_read', 'is_replied', 'created_at', 'replied_at', 'admin_response'
        ]
        read_only_fields = ['id', 'created_at', 'is_read', 'is_replied', 'replied_at', 'admin_response']


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name']
        read_only_fields = ['id']