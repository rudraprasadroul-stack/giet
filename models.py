from django.db import models
from django.utils import timezone

class TrafficLog(models.Model):
    source_ip = models.GenericIPAddressField()
    behavior_score = models.FloatField()
    anomaly = models.BooleanField(default=False)
    status = models.CharField(max_length=20, default="Allowed")
    timestamp = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f"{self.source_ip} - {self.status}"

class IntrusionAlert(models.Model):
    SEVERITY_CHOICES = [
        ('High', 'High'),
        ('Medium', 'Medium'),
        ('Low', 'Low'),
    ]
    message = models.CharField(max_length=255)
    severity = models.CharField(max_length=10, choices=SEVERITY_CHOICES)
    timestamp = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f"[{self.severity}] {self.message}"

class SystemMetric(models.Model):
    cpu_usage = models.FloatField()
    mem_usage = models.FloatField()
    threats_blocked = models.IntegerField(default=0)
    risk_score = models.IntegerField(default=0)
    timestamp = models.DateTimeField(auto_now_add=True)
