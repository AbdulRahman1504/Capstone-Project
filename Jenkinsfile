
pipeline {
    agent any

    environment {
        IMAGE_NAME = "YOUR_DOCKERHUB_USERNAME/devops-capstone"
        APP_HOST = "APP_PUBLIC_IP"
        APP_PORT = "3000"
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build') {
            steps {
                echo 'Building Node.js application'
                sh 'node --check app.js'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing application source'
                sh 'test -s app.js'
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build -t $IMAGE_NAME:$BUILD_NUMBER .'
                sh 'docker tag $IMAGE_NAME:$BUILD_NUMBER $IMAGE_NAME:latest'
            }
        }

        stage('Docker Push') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_TOKEN'
                    )
                ]) {
                    sh '''
                        echo "$DOCKER_TOKEN" | docker login \
                        -u "$DOCKER_USER" --password-stdin

                        docker push $IMAGE_NAME:$BUILD_NUMBER
                        docker push $IMAGE_NAME:latest

                        docker logout
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                sshagent(credentials: ['app-ec2-ssh']) {
                    sh '''
                        ssh -o StrictHostKeyChecking=yes ubuntu@$APP_HOST "
                            sudo docker pull $IMAGE_NAME:latest &&
                            sudo docker rm -f devops-app || true
                            sudo docker run -d \
                              --restart unless-stopped \
                              --name devops-app \
                              -p 80:3000 \
                              $IMAGE_NAME:latest
                        "
                    '''
                }
            }
        }

        stage('Verify Deployment') {
            steps {
                sh '''
                    sleep 5
                    curl --fail --retry 5 --retry-delay 2 \
                    http://$APP_HOST/
                '''
            }
        }
    }

    post {
        success {
            echo 'SUCCESS: Application deployed and verified!'
        }

        failure {
            echo 'FAILED: Check Jenkins console output.'
        }
    }
}
