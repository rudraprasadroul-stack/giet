import time
import random
from django.core.management.base import BaseCommand
from django.utils import timezone
from api.models import TrafficLog, IntrusionAlert, SystemMetric

class Command(BaseCommand):
    help = 'Simulates real-time cyber traffic and alerts'

    def handle(self, *args, **options):
        self.stdout.write(self.style.SUCCESS('Starting Cyber Traffic Simulation...'))
        
        ips = ["192.168.1.100", "10.0.0.88", "172.16.4.10", "192.168.1.55", "10.0.0.99"]
        alert_msgs = [
            "Lateral movement detected",
            "Multiple failed login attempts",
            "New device fingerprint learned",
            "Suspicious outbound traffic spike",
            "Credential abuse predicted",
            "Port scanning detected"
        ]

        try:
            while True:
                # 1. Generate Traffic Log
                ip = random.choice(ips)
                score = round(random.uniform(0.1, 0.99), 2)
                anomaly = score > 0.8
                status = "Quarantined" if score > 0.9 else "Allowed"
                
                TrafficLog.objects.create(
                    source_ip=ip,
                    behavior_score=score,
                    anomaly=anomaly,
                    status=status
                )

                # Keep only last 50 logs
                if TrafficLog.objects.count() > 50:
                    oldest = TrafficLog.objects.order_by('timestamp').first()
                    if oldest: oldest.delete()

                # 2. Maybe Generate Alert (30% chance)
                if random.random() < 0.3:
                    level = random.choice(['High', 'Medium', 'Low'])
                    IntrusionAlert.objects.create(
                        message=random.choice(alert_msgs),
                        severity=level
                    )
                    # Keep only last 20 alerts
                    if IntrusionAlert.objects.count() > 20:
                        oldest = IntrusionAlert.objects.order_by('timestamp').first()
                        if oldest: oldest.delete()

                # 3. Update System Metrics
                SystemMetric.objects.create(
                    cpu_usage=random.randint(10, 60),
                    mem_usage=random.randint(20, 80),
                    threats_blocked=TrafficLog.objects.filter(status='Quarantined').count(),
                    risk_score=random.randint(0, 100)
                )
                # Keep only last 1 metric
                if SystemMetric.objects.count() > 1:
                    oldest = SystemMetric.objects.order_by('id').first()
                    if oldest: oldest.delete()

                self.stdout.write(f"Logged traffic from {ip} (Score: {score})")
                time.sleep(3) # Wait 3 seconds before next batch

        except KeyboardInterrupt:
            self.stdout.write(self.style.SUCCESS('Simulation stopped.'))
