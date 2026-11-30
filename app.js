 
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end(`
        <html>
          <head>
            <title>DevOps Capstone Project</title>
            <style>
                body {
                    font-family: Arial;
                    text-align: center;
                    background: #f4f4f4;
                    padding: 30px;
                }

                img {
                    max-width: 600px;
                    width: 90%;
                    margin: 15px;
                    border-radius: 10px;
                }

                .logo {
                    width: 180px;
                    height: 180px;
                    object-fit: contain;
                }
            </style>
        </head>
        <body>

            <h1>DevOps Capstone Application</h1>
            <img class="logo"
                 src="/Screenshot/Devops.png"
                 alt="DevOps Logo">

            <h2>Docker Screenshot</h2>
            <img src="/Screenshot/docker.png"
                 alt="Docker Screenshot">

            <h2>Grafana Monitoring Dashboard</h2>
            <img src="/screenshots/grafana.png"
                 alt="Grafana Screenshot">

            <h2>Prometheus Monitoring Dashboard</h2>
            <img src="/screenshots/prometheus.png"
                 alt="Prometheus Screenshot">

                 <h2>Jenkins pipeline</h2>
            <img src="/screenshots/jenkins.png"
                 alt="Jenkins Screenshot">

              
          </body>
        </html>
    `);
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});
