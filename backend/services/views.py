from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated, IsAdminUser
from django.db.models import Count, Sum, Q
from django.utils import timezone
from datetime import timedelta
from .models import Service, ServiceApplication, Payment, ContactMessage
from .serializers import (
    ServiceSerializer, 
    ServiceApplicationSerializer,
    ServiceApplicationCreateSerializer,
    PaymentSerializer,
    PaymentCreateSerializer,
    ContactMessageSerializer
)


class ServiceViewSet(viewsets.ModelViewSet):
    """ViewSet for Service model"""
    queryset = Service.objects.filter(is_active=True)
    serializer_class = ServiceSerializer
    permission_classes = [AllowAny]
    
    def get_permissions(self):
        # For demo purposes, allow access to all actions
        return [AllowAny()]
        # if self.action in ['create', 'update', 'partial_update', 'destroy']:
        #     return [IsAdminUser()]
        # return [AllowAny()]


class ServiceApplicationViewSet(viewsets.ModelViewSet):
    """ViewSet for ServiceApplication model"""
    queryset = ServiceApplication.objects.all()
    permission_classes = [AllowAny]
    
    def get_serializer_class(self):
        if self.action == 'create':
            return ServiceApplicationCreateSerializer
        return ServiceApplicationSerializer
    
    def get_permissions(self):
        # For demo purposes, allow access to all actions
        return [AllowAny()]
        # if self.action in ['list', 'retrieve', 'update', 'partial_update', 'destroy']:
        #     return [IsAdminUser()]
        # return [AllowAny()]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(
            {
                'message': 'Application submitted successfully',
                'application': serializer.data
            },
            status=status.HTTP_201_CREATED,
            headers=headers
        )
    
    @action(detail=True, methods=['post'])
    def update_status(self, request, pk=None):
        """Update application status"""
        application = self.get_object()
        new_status = request.data.get('status')
        
        if new_status not in dict(ServiceApplication.STATUS_CHOICES):
            return Response(
                {'error': 'Invalid status'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        application.status = new_status
        if new_status in ['approved', 'rejected']:
            application.reviewed_at = timezone.now()
        if new_status == 'completed':
            application.completed_at = timezone.now()
        
        application.save()
        
        serializer = self.get_serializer(application)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """Get application statistics"""
        total = ServiceApplication.objects.count()
        pending = ServiceApplication.objects.filter(status='pending').count()
        approved = ServiceApplication.objects.filter(status='approved').count()
        completed = ServiceApplication.objects.filter(status='completed').count()
        
        # Applications by service
        by_service = ServiceApplication.objects.values('service__name').annotate(
            count=Count('id')
        ).order_by('-count')
        
        # Recent applications (last 30 days)
        thirty_days_ago = timezone.now() - timedelta(days=30)
        recent = ServiceApplication.objects.filter(
            created_at__gte=thirty_days_ago
        ).count()
        
        return Response({
            'total': total,
            'pending': pending,
            'approved': approved,
            'completed': completed,
            'recent_30_days': recent,
            'by_service': list(by_service)
        })


class PaymentViewSet(viewsets.ModelViewSet):
    """ViewSet for Payment model"""
    queryset = Payment.objects.all()
    permission_classes = [AllowAny]
    
    def get_serializer_class(self):
        if self.action == 'create':
            return PaymentCreateSerializer
        return PaymentSerializer
    
    def get_permissions(self):
        # For demo purposes, allow access to all actions
        return [AllowAny()]
        # if self.action in ['list', 'retrieve', 'update', 'partial_update', 'destroy']:
        #     return [IsAdminUser()]
        # return [AllowAny()]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Here you would integrate with payment gateway (Stripe, PayPal, etc.)
        # For now, we'll just create the payment record
        
        payment = serializer.save(status='processing')
        
        # Simulate payment processing
        # In production, this would be handled by webhook from payment gateway
        payment.status = 'completed'
        payment.completed_at = timezone.now()
        payment.save()
        
        response_serializer = PaymentSerializer(payment)
        return Response(
            {
                'message': 'Payment processed successfully',
                'payment': response_serializer.data
            },
            status=status.HTTP_201_CREATED
        )
    
    @action(detail=False, methods=['get'])
    def statistics(self, request):
        """Get payment statistics"""
        total_payments = Payment.objects.filter(status='completed').count()
        total_revenue = Payment.objects.filter(
            status='completed'
        ).aggregate(Sum('amount'))['amount__sum'] or 0
        
        pending_payments = Payment.objects.filter(status='pending').count()
        failed_payments = Payment.objects.filter(status='failed').count()
        
        # Revenue by month (last 6 months)
        six_months_ago = timezone.now() - timedelta(days=180)
        monthly_revenue = Payment.objects.filter(
            status='completed',
            completed_at__gte=six_months_ago
        ).extra(
            select={'month': 'strftime("%%Y-%%m", completed_at)'}
        ).values('month').annotate(
            revenue=Sum('amount'),
            count=Count('id')
        ).order_by('month')
        
        return Response({
            'total_payments': total_payments,
            'total_revenue': float(total_revenue),
            'pending_payments': pending_payments,
            'failed_payments': failed_payments,
            'monthly_revenue': list(monthly_revenue)
        })


class ContactMessageViewSet(viewsets.ModelViewSet):
    """ViewSet for ContactMessage model"""
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]
    
    def get_permissions(self):
        # For demo purposes, allow access to all actions
        return [AllowAny()]
        # if self.action in ['list', 'retrieve', 'update', 'partial_update', 'destroy']:
        #     return [IsAdminUser()]
        # return [AllowAny()]
    
    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(
            {'message': 'Message sent successfully'},
            status=status.HTTP_201_CREATED
        )
    
    @action(detail=True, methods=['post'])
    def mark_read(self, request, pk=None):
        """Mark message as read"""
        message = self.get_object()
        message.is_read = True
        message.save()
        serializer = self.get_serializer(message)
        return Response(serializer.data)