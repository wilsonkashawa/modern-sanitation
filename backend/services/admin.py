from django.contrib import admin
from .models import Service, ServiceApplication, Payment, ContactMessage


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ['name', 'category', 'price', 'is_active', 'created_at']
    list_filter = ['category', 'is_active', 'created_at']
    search_fields = ['name', 'description']
    ordering = ['-created_at']


@admin.register(ServiceApplication)
class ServiceApplicationAdmin(admin.ModelAdmin):
    list_display = ['id', 'customer_name', 'service', 'status', 'preferred_date', 'created_at']
    list_filter = ['status', 'property_type', 'service', 'created_at']
    search_fields = ['customer_name', 'customer_email', 'customer_phone']
    ordering = ['-created_at']
    readonly_fields = ['created_at', 'updated_at']
    
    fieldsets = (
        ('Customer Information', {
            'fields': ('customer_name', 'customer_email', 'customer_phone', 'customer_address')
        }),
        ('Service Details', {
            'fields': ('service', 'property_type', 'preferred_date', 'preferred_time', 'additional_notes')
        }),
        ('Application Status', {
            'fields': ('status', 'assigned_to', 'admin_notes')
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at', 'reviewed_at', 'completed_at'),
            'classes': ('collapse',)
        }),
    )


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ['id', 'application', 'amount', 'payment_method', 'status', 'created_at']
    list_filter = ['status', 'payment_method', 'payment_gateway', 'created_at']
    search_fields = ['transaction_id', 'application__customer_name']
    ordering = ['-created_at']
    readonly_fields = ['created_at', 'updated_at', 'completed_at']


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['id', 'name', 'subject', 'is_read', 'is_replied', 'created_at']
    list_filter = ['is_read', 'is_replied', 'created_at']
    search_fields = ['name', 'email', 'subject', 'message']
    ordering = ['-created_at']
    readonly_fields = ['created_at', 'replied_at']