 
const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/html"
    });

    res.end(`
        <html>
          <head>
            <title>DevOps Capstone</title>
          </head>
          <body style="font-family: Arial; text-align: center; margin-top: 100px;">
            <h1>DevOps Capstone Project</h1>
            <h2>Node.js Application Successfully Deployed!</h2>
            <p>CI/CD Pipeline: Jenkins + Docker + AWS EC2</p>
            <p>Status: Running Successfully</p>
          </body>
        </html>
    `);
});

server.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});
