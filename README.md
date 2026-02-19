# AI Adaptive Cyber Defense System 🛡️

A next-generation Security Operations Center (SOC) dashboard powered by Artificial Intelligence. This system provides real-time threat detection, predictive attack path analysis, and adaptive defense mechanisms in a unified, glassmorphism-style interface.

## 🚀 Key Features

### 1. **Predictive Intelligence**
-   **Attack Probability Heatmap**: Visualizes risk across different network segments (Internal, Cloud, Edge, Workstations).
-   **Forecasted Threat Timeline**: Predicts future attack steps (e.g., "Lateral Movement in T+10s") with confidence scores.

### 2. **Real-Time Monitoring**
-   **Live Traffic Intelligence**: A dynamic table tracking IP addresses, behavior scores, and anomaly status.
-   **Intrusion Alerts Feed**: A scrolling feed of color-coded security alerts (High, Medium, Low severity).
-   **Operational Metrics**: Live counters for Threats Blocked, Current Risk Score, and AI Prediction Accuracy.

### 3. **Adaptive Defense**
-   **Automated Mitigation**: AI-suggested rules for firewall hardening and network isolation.
-   **Human-in-the-Loop (HITL)**: "Approve" and "Reject" buttons for reinforcement learning feedback.
-   **Active Controls**: One-click manual overrides to "Auto-Harden Firewall," "Enable Zero Trust," "Isolate Segment," or "Deploy Honeypot."

### 4. **Explainable AI (XAI)**
-   **Feature Attribution**: Bar charts showing which network features (Packet Size, Flow Duration, etc.) contributed most to the AI's decision.
-   **Visualized Attack Path**: Text-based reasoning explaining the logic behind anomaly detection.

---

## 🛠️ Technology Stack

-   **Backend**: Django 5.x (Python) with SQLite database.
-   **Frontend**: HTML5, CSS3 (Custom Glassmorphism Design), Vanilla JavaScript.
-   **Visualization**: Chart.js 4.x for radar and bar charts.
-   **Data Simulation**: Custom management command (`simulate_traffic.py`) for realistic data generation.

---

## ⚡ Quick Start

### Prerequisites
-   Python 3.10+
-   Pip (Python Package Manager)

### Installation & Running

1.  **Clone the Repository** (if not already downloaded).
2.  **Run the Setup Script**:
    Double-click `run.bat` or run it from the terminal:
    ```powershell
    .\run.bat
    ```
    This script will automatically:
    -   Install dependencies (`django`, `django-cors-headers`).
    -   Apply database migrations.
    -   Start the background traffic simulation.
    -   Launch the Django development server.

3.  **Access the Dashboard**:
    Open your browser and navigate to:
    ```
    http://127.0.0.1:8000/
    ```

4.  **Login**:
    -   **Username**: Any valid registration (Register via the "Register" tab).
    -   **Password**: Your chosen password.

---

## 📂 Project Structure

```
cyber_defence_project/
├── backend/
│   ├── api/                # Django App for API endpoints
│   │   ├── models.py       # Database Schema (TrafficLog, IntrusionAlert)
│   │   ├── views.py        # API Logic & Views
│   │   └── management/     # Custom Commands (simulate_traffic)
│   ├── backend/            # Project Settings & URLs
│   └── manage.py           # Django Management Script
├── frontend/
│   ├── index.html          # Main Dashboard Interface
│   ├── login.html          # Login/Register Page
│   └── script.js           # Frontend Logic & Chart.js Config
├── run.bat                 # One-click startup script
└── README.md               # Project Documentation
```

## 🔮 Future Roadmap
-   Integration with live packet capture (Scapy/Zeek).
-   Connection to TensorFlow/PyTorch models for real-time inference.
-   Role-Based Access Control (RBAC) for different security levels.
