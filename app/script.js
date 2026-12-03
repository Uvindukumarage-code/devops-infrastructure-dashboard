// Simulated infrastructure state
const servers = [
    { name: "prod-web-01", ip: "10.0.1.10", os: "Ubuntu 24.04 LTS", cpu: 38, ram: 62, uptime: "42d 14h", status: "Online" },
    { name: "prod-web-02", ip: "10.0.1.11", os: "Ubuntu 24.04 LTS", cpu: 45, ram: 58, uptime: "42d 14h", status: "Online" },
    { name: "prod-db-01",  ip: "10.0.2.20", os: "Ubuntu 24.04 LTS", cpu: 79, ram: 84, uptime: "19d 06h", status: "Warning" },
    { name: "backup-srv",  ip: "10.0.3.50", os: "Debian 12",        cpu: 0,  ram: 0,  uptime: "0d 00h",  status: "Offline" }
];

const services = [
    { name: "Nginx Reverse Proxy", status: "Running" },
    { name: "PostgreSQL Primary",  status: "Degraded" },
    { name: "Docker Daemon",       status: "Running" },
    { name: "Fail2ban Security",   status: "Running" }
];

const logs = [
    "[19:42:10] INFO: prod-web-01 health check passed (200 OK)",
    "[19:45:03] WARN: prod-db-01 memory utilization crossed 80% threshold",
    "[19:48:22] ERROR: backup-srv connection timed out on port 22",
    "[19:50:00] INFO: Automated snapshot scheduled for prod-db-01"
];

function getStatusClass(status) {
    if (["Online", "Running"].includes(status)) return "status-ok";
    if (["Warning", "Degraded"].includes(status)) return "status-warn";
    return "status-err";
}

function renderDashboard() {
    // 1. Render Overview Metrics
    const onlineCount = servers.filter(s => s.status !== "Offline").length;
    const offlineCount = servers.length - onlineCount;
    const activeServers = servers.filter(s => s.status !== "Offline");
    const avgCpu = Math.round(activeServers.reduce((sum, s) => sum + s.cpu, 0) / activeServers.length);

    document.getElementById("total-servers").textContent = servers.length;
    document.getElementById("online-servers").textContent = onlineCount;
    document.getElementById("offline-servers").textContent = offlineCount;
    document.getElementById("avg-cpu").textContent = `${avgCpu}%`;

    // 2. Render Server Table
    const tbody = document.getElementById("server-table-body");
    tbody.innerHTML = servers.map(server => `
        <tr>
            <td><strong>${server.name}</strong></td>
            <td><code>${server.ip}</code></td>
            <td>${server.os}</td>
            <td>${server.cpu}% / ${server.ram}%</td>
            <td>${server.uptime}</td>
            <td class="${getStatusClass(server.status)}">${server.status}</td>
        </tr>
    `).join("");

    // 3. Render Services
    const serviceList = document.getElementById("service-list");
    serviceList.innerHTML = services.map(svc => `
        <li>
            <span>${svc.name}</span>
            <span class="${getStatusClass(svc.status)}">${svc.status}</span>
        </li>
    `).join("");

    // 4. Render Logs
    const logBox = document.getElementById("activity-logs");
    logBox.innerHTML = logs.map(entry => `<div class="log-entry">${entry}</div>`).join("");
}

// Simulate live CPU fluctuation every 3 seconds
function simulateLiveMetrics() {
    servers.forEach(server => {
        if (server.status !== "Offline") {
            const delta = Math.floor(Math.random() * 7) - 3; // -3% to +3%
            server.cpu = Math.min(99, Math.max(5, server.cpu + delta));
        }
    });
    document.getElementById("last-updated").textContent = `Last updated: ${new Date().toLocaleTimeString()}`;
    renderDashboard();
}

// Initial render + start live loop
renderDashboard();
setInterval(simulateLiveMetrics, 3000);