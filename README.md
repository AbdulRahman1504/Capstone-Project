DevOps Capstone – End-to-End CI/CD Pipeline

Project Overview

This project implements an end-to-end CI/CD pipeline for a Node.js Express application using DevOps tools and cloud infrastructure.

Whenever a developer pushes code to GitHub, Jenkins automatically detects the changes, downloads the latest source code, installs dependencies, executes tests, builds a Docker image, pushes it to Docker Hub, and deploys the application to an AWS EC2 instance.

Prometheus and Grafana are used to monitor server and container performance. Bash scripting and Cron automate application log backups and Docker cleanup.

 Project Objectives
Automate application deployment using Jenkins.
Implement Continuous Integration and Continuous Deployment.
Containerize the Node.js application using Docker.
Push Docker images to Docker Hub.
Deploy the application on AWS EC2.
Monitor infrastructure using Prometheus and Grafana.
Automate log backups and cleanup using Bash and Cron.

Technology Stack

Category	                 Technology
Programming Language   --->	 Node.js
Source Code Management --->	 Git, GitHub
CI/CD                  --->	 Jenkins
Containerization       --->  Docker
Container Registry	   --->  Docker Hub
Cloud Platform	       --->  AWS EC2
Operating System       --->	 Ubuntu 24.04 
Monitoring	           --->  Prometheus, Grafana
Metrics Collection     --->	 Node Exporter
Automation             --->	 Bash, Cron
Deployment             --->	 SSH

Project Structure


Capstone Project/
│
├── app.js
├── Dockerfile
├── Jenkinsfile
├── Monitoring/
│   └── prometheus.yml
├── Scripts/
│   └── backup.sh
|   └── clean.sh
├── README.md


⚙️ Prerequisites

Install the following tools:

Node.js 22 
Git
Docker
GitHub account
Docker Hub account
AWS account
Jenkins server
Ubuntu EC2 instances
💻 Setup and Run Instructions
1. Clone the Repository
bash
git clone https://github.com/YOUR_GITHUB_USERNAME/capstone-app.git

cd devops-app


Open your browser:

text
http://localhost:3000

2. Check Application Health
bash
curl http://localhost:3000/health


Expected response:

json
{
  "status": "UP",
  "uptime": 120
}

🐳 Docker Setup and Execution
1. Build Docker Image
bash
docker build -t devops-capstone .

2. Run Docker Container
bash
docker run -d \
  --restart unless-stopped \
  --name devops-app \
  -p 3000:3000 \
  devops-capstone

3. Verify Container
bash
docker ps

4. Check Application
bash
curl http://localhost:3000/health

5. View Container Logs
bash
docker logs devops-app

6. Stop and Remove Container
bash
docker rm -f devops-app

📸 Docker Screenshot

!Docker Container Screenshot

🔄 CI/CD Pipeline Using Jenkins

Jenkins automates the complete application delivery process.

Pipeline Workflow
text
Developer
    |
    v
GitHub Repository
    |
    | Webhook
    v
Jenkins Server (EC2-1)
    |
    ├── Checkout Source Code
    |
    ├── Install Dependencies
    |
    ├── Run Tests
    |
    ├── Build Docker Image
    |
    ├── Push Image to Docker Hub
    |
    └── Deploy through SSH
             |
             v
       Application EC2 (EC2-2)
             |
             v
       Docker Container
             |
             v
       Node.js Application

Jenkins Pipeline Stages
Checkout: Retrieves the latest source code from GitHub.
Install Dependencies: Installs application dependencies using npm.
Test: Executes application tests.
Docker Build: Creates the Docker image.
Docker Push: Uploads the image to Docker Hub.
Deploy: Connects to the application EC2 server using SSH and deploys the latest image.
Verify Deployment: Checks the application health endpoint.
Jenkins Configuration
Configuration	Value
Jenkins Port	8080
Pipeline File	Jenkinsfile
Docker Hub Repository	abdulrahman1504/devops-capstone
Docker Hub Credential ID	dockerhub-creds
SSH Credential ID	app-server-ssh
Deployment User	ubuntu
Application Server IP	13.235.171.220
Required Jenkins Plugins
Pipeline
Git
Credentials Binding
SSH Agent
Configure Jenkins Credentials

Add the following credentials:

Docker Hub Credentials

ID: dockerhub-creds
Username: Docker Hub username
Password: Docker Hub access token

Application Server SSH Credentials

ID: app-server-ssh
Kind: SSH Username with private key
Username: ubuntu
Private Key: Application EC2 private key

Never commit private keys or access tokens to GitHub.

☁️ AWS EC2 Deployment

The project uses two EC2 instances.

EC2 Instance	Purpose
EC2-1	Jenkins, Prometheus and Grafana
EC2-2	Docker and Node.js application
Application Deployment

The Jenkins pipeline connects to the application server through SSH.

The Docker image is pulled from Docker Hub and deployed as a container.

Docker deployment configuration:

bash
sudo docker pull abdulrahman1504/devops-capstone:latest

sudo docker rm -f devops-app || true

sudo docker run -d \
  --restart unless-stopped \
  --name devops-app \
  -p 80:3000 \
  abdulrahman1504/devops-capstone:latest

Access the Deployed Application
text
http://13.235.171.220


Health check:

bash
curl http://13.235.171.220/health

🔔 GitHub Webhook Configuration

GitHub Webhooks automatically notify Jenkins whenever new code is pushed.

Webhook Settings

Navigate to:

GitHub Repository → Settings → Webhooks → Add Webhook.

Configure:

Setting	Value
Payload URL	http://JENKINS_PUBLIC_IP:8080/github-webhook/
Content Type	application/json
Event	Just the push event
Active	Enabled

In Jenkins:

Open the Pipeline job.
Click Configure.
Go to Build Triggers.
Enable GitHub hook trigger for GITScm polling.
Save.

Ensure Jenkins is reachable from GitHub and secure its access appropriately. HTTPS is recommended.

📊 Monitoring with Prometheus and Grafana

Prometheus and Grafana monitor infrastructure and application containers.

Monitoring Components
Tool	Purpose
Prometheus	Metrics collection
Grafana	Monitoring dashboards
Node Exporter	Linux system metrics
cAdvisor	Docker container metrics
Prometheus Access
text
http://JENKINS_PUBLIC_IP:9090


Check targets:

text
http://JENKINS_PUBLIC_IP:9090/targets

Grafana Access
text
http://JENKINS_PUBLIC_IP:3000


Recommended dashboards:

Node Exporter Full – ID 1860
cAdvisor – ID 14282
Grafana Screenshot

!Grafana Monitoring Dashboard

🔧 Backup and Cleanup Automation

The project uses a Bash script located at:

text
Scripts/backup.sh

Backup Features
Collects Docker container logs.
Compresses log files.
Stores backup archives.
Deletes backups older than seven days.
Removes unused Docker images.
Records backup execution logs.
Execute Backup Script
bash
chmod +x Scripts/backup.sh

./Scripts/backup.sh

Configure Cron Job

To execute the backup every day at 2 AM:

bash
crontab -e


Add:

cron
0 2 * * * /home/ubuntu/Scripts/backup.sh >> /home/ubuntu/cron.out 2>&1


Ensure the script's paths and permissions match the actual application server configuration.

🔐 Security Configuration
Store credentials securely in Jenkins.
Use SSH keys for EC2 communication.
Restrict AWS Security Group inbound rules.
Avoid exposing Jenkins and monitoring dashboards publicly.
Never upload .pem files or .env secrets to GitHub.
Keep SSH host-key verification enabled.
Use HTTPS for production webhooks and application access.
🌐 Network Ports
Port	Service	Server
22	SSH	Both EC2 instances
80	Node.js Application	Application EC2
8080	Jenkins	Jenkins EC2
9090	Prometheus	Jenkins EC2
3000	Grafana	Jenkins EC2
9100	Node Exporter	Both EC2 instances
8081	cAdvisor	Application EC2

Only expose the required ports to trusted sources.

🧪 Testing and Verification

After deployment, verify the following:

bash
# Check running containers
docker ps

# Check application health
curl http://13.235.171.220/health

# Check application logs
docker logs devops-app

# Check Docker images
docker images


Verify that:

GitHub webhook triggers Jenkins.
Jenkins pipeline completes successfully.
Docker image is pushed to Docker Hub.
Application container runs on EC2.
Application health endpoint returns UP.
Prometheus targets are UP.
Grafana dashboards display metrics.
Backup script executes successfully.
📈 Project Outcomes

This project demonstrates:

End-to-end CI/CD automation.
GitHub and Jenkins integration.
Docker image building and publishing.
AWS EC2 deployment through SSH.
Automated container deployment.
Infrastructure and container monitoring.
Bash scripting and Cron automation.
Log backup and cleanup.
👨‍💻 Author

Abdul Rahman

DevOps Capstone Project

Technologies: Node.js | Express | GitHub | Jenkins | Docker | Docker Hub | AWS EC2 | Prometheus | Grafana

⭐ If you find this project useful, please consider starring the repository!