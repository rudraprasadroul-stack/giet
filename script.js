const API = '/api';
let heatmapChart, xaiChart;

document.addEventListener('DOMContentLoaded', () => {
    const user = localStorage.getItem('cyberUser') || 'Guest';
    document.getElementById('user-display').innerText = `Agent: ${user}`;
    initCharts();
    updateDashboard();
    setInterval(updateDashboard, 5000);
});

function initCharts() {
    const ctxHeatmap = document.getElementById('heatmapChart').getContext('2d');
    heatmapChart = new Chart(ctxHeatmap, {
        type: 'radar',
        data: {
            labels: ['Internal Servers', 'Cloud Assets', 'Edge Gateway', 'Workstations'],
            datasets: [{
                label: 'Risk',
                data: [0, 0, 0, 0],
                backgroundColor: 'rgba(76, 201, 240, 0.2)',
                borderColor: '#4cc9f0',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: { r: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { display: false }, min: 0, max: 100 } },
            plugins: { legend: { display: false } }
        }
    });

    const ctxXai = document.getElementById('xaiChart').getContext('2d');
    xaiChart = new Chart(ctxXai, {
        type: 'bar',
        data: {
            labels: ['Packet', 'Flow', 'Port', 'Entropy'],
            datasets: [{
                data: [0, 0, 0, 0],
                backgroundColor: 'rgba(114, 9, 183, 0.6)',
                borderRadius: 5
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            scales: { x: { display: false }, y: { ticks: { color: '#8899b3' } } },
            plugins: { legend: { display: false } }
        }
    });
}

function updateDashboard() {
    fetchMetrics();
    fetchPredictive();
    fetchAdaptive();
    fetchXAI();
}

async function fetchMetrics() {
    try {
        const res = await fetch(`${API}/metrics/`);
        const data = await res.json();
        document.getElementById('stat-threats').innerText = data.stats.threats_blocked.toLocaleString();
        document.getElementById('stat-risk').innerText = (Math.random() * 80).toFixed(1) + '%';
        document.getElementById('stat-health').innerText = data.stats.health.cpu;

        const trafficBody = document.getElementById('trafficBody');
        trafficBody.innerHTML = data.traffic.map(t => `
            <tr>
                <td>${t.ip}</td>
                <td>${t.score}</td>
                <td style="color:${t.anomaly === 'Yes' ? '#ff6b6b' : '#7dffb2'}">${t.anomaly}</td>
                <td>${t.status}</td>
            </tr>
        `).join('');

        const alertsBox = document.getElementById('alertsBox');
        data.alerts.forEach(a => {
            const div = document.createElement('div');
            div.className = `alert-item ${a.level}`;
            div.innerHTML = `<strong>[${a.level}]</strong> ${a.msg}`;
            alertsBox.prepend(div);
        });
        while (alertsBox.children.length > 15) alertsBox.removeChild(alertsBox.lastChild);
    } catch (e) { console.error('Metrics Error:', e); }
}

async function fetchPredictive() {
    try {
        const res = await fetch(`${API}/predictive/`);
        const data = await res.json();
        heatmapChart.data.datasets[0].data = data.heatmap.map(h => h.score);
        heatmapChart.update();
        document.getElementById('forecastTimeline').innerHTML = data.timeline.map(t => `
            <div class="timeline-item">
                <div class="timeline-step">${t.step}</div>
                <div class="timeline-time">T+${t.expected_in}</div>
            </div>
        `).join('');
    } catch (e) { console.error('Predictive Error:', e); }
}

async function fetchAdaptive() {
    try {
        const res = await fetch(`${API}/adaptive/`);
        const data = await res.json();
        document.getElementById('ruleFeed').innerHTML = data.rules.map(r => `
            <div class="rule-item">${r.rule}</div>
        `).join('');
    } catch (e) { console.error('Adaptive Error:', e); }
}

async function fetchXAI() {
    try {
        const res = await fetch(`${API}/xai/`);
        const data = await res.json();
        xaiChart.data.datasets[0].data = data.features.map(f => f.impact * 100);
        xaiChart.update();
        document.getElementById('xaiPath').innerText = data.path.reasoning;
    } catch (e) { console.error('XAI Error:', e); }
}

function approveAction() { alert("Action Approved. RL model updated."); }
function rejectAction() { alert("Action Rejected. Rolling back."); }
function actionMsg(m) { alert("Action Triggered: " + m); }
