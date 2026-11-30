 
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end(`
        <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DevOps Capstone</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #e2e8f0;
      background: radial-gradient(circle at 20% 20%, #1e3a8a 0%, transparent 45%),
                  radial-gradient(circle at 80% 80%, #6d28d9 0%, transparent 45%),
                  #0f172a;
    }

    .card {
      width: 100%;
      max-width: 760px;
      padding: 48px 40px;
      text-align: center;
      background: rgba(15, 23, 42, 0.75);
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 20px;
      backdrop-filter: blur(10px);
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.45);
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 6px 14px;
      font-size: 0.85rem;
      font-weight: 600;
      color: #4ade80;
      background: rgba(74, 222, 128, 0.12);
      border: 1px solid rgba(74, 222, 128, 0.35);
      border-radius: 999px;
    }

    .dot {
      width: 9px;
      height: 9px;
      background: #4ade80;
      border-radius: 50%;
      animation: pulse 1.8s infinite;
    }

    @keyframes pulse {
      0%   { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0.6); }
      70%  { box-shadow: 0 0 0 10px rgba(74, 222, 128, 0); }
      100% { box-shadow: 0 0 0 0 rgba(74, 222, 128, 0); }
    }

    h1 {
      margin: 24px 0 8px;
      font-size: clamp(2rem, 5vw, 2.8rem);
      font-weight: 800;
      letter-spacing: -0.02em;
      background: linear-gradient(90deg, #60a5fa, #a78bfa);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .subtitle {
      font-size: 1.1rem;
      color: #94a3b8;
      margin-bottom: 36px;
    }

    .pipeline {
      display: flex;
      flex-wrap: wrap;
      align-items: stretch;
      justify-content: center;
      gap: 12px;
      margin-bottom: 36px;
    }

    .step {
      flex: 1 1 150px;
      padding: 18px 12px;
      background: rgba(30, 41, 59, 0.8);
      border: 1px solid rgba(148, 163, 184, 0.2);
      border-radius: 14px;
      transition: transform 0.2s, border-color 0.2s;
    }

    .step:hover {
      transform: translateY(-4px);
      border-color: #60a5fa;
    }

    .step .icon { font-size: 1.8rem; margin-bottom: 8px; }
    .step .name { font-weight: 700; color: #f1f5f9; }
    .step .role { font-size: 0.8rem; color: #94a3b8; margin-top: 4px; }

    .status {
      display: flex;
      justify-content: center;
      gap: 32px;
      flex-wrap: wrap;
      padding-top: 24px;
      border-top: 1px solid rgba(148, 163, 184, 0.2);
      font-size: 0.9rem;
      color: #94a3b8;
    }

    .status strong { display: block; color: #f1f5f9; font-size: 1rem; margin-top: 2px; }

    @media (max-width: 480px) {
      .card { padding: 32px 20px; }
    }
  </style>
</head>
<body>
  <main class="card">
    <span class="badge"><span class="dot"></span> Running Successfully</span>

    <h1>DevOps Capstone Project</h1>
    <p class="subtitle">Node.js application successfully deployed!</p>

    <section class="pipeline" aria-label="CI/CD pipeline">
      <div class="step">
        <div class="icon">🟢</div>
        <div class="name">Node.js</div>
        <div class="role">Application</div>
      </div>
      <div class="step">
        <div class="icon">🔧</div>
        <div class="name">Jenkins</div>
        <div class="role">CI/CD Automation</div>
      </div>
      <div class="step">
        <div class="icon">🐳</div>
        <div class="name">Docker</div>
        <div class="role">Containerization</div>
      </div>
      <div class="step">
        <div class="icon">☁️</div>
        <div class="name">AWS EC2</div>
        <div class="role">Hosting</div>
      </div>
      <div class="step">
        <div class="icon">🔥</div>
        <div class="name">Prometheus</div>
        <div class="role">Metrics Collection</div>
      </div>
      <div class="step">
        <div class="icon">📊</div>
        <div class="name">Grafana</div>
        <div class="role">Dashboards</div>
      </div>
      <div class="step">
        <div class="icon">💾</div>
        <div class="name">Backups</div>
        <div class="role">Cron + Shell Script</div>
      </div>
    </section>

    <div class="status">
      <div>Pipeline<strong>Jenkins + Docker + AWS EC2</strong></div>
      <div>Monitoring<strong>Prometheus + Grafana</strong></div>
      <div>Backups<strong>Daily at 02:00 AM</strong></div>
      <div>Status<strong>Operational</strong></div>
    </div>
  </main>
</body>
</html>

    `);
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});
