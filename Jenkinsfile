pipeline {
    agent any

    options {
        skipDefaultCheckout()
    }

    environment {
        DOCKERHUB_USERNAME = 'rakesh0434'
    }

    stages {

        stage('Clean Workspace') {
            steps {
                deleteDir()
            }
        }

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Build Images') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Tag Images') {
            steps {
                sh '''
                    docker tag three-tier-employee-app-pipeline-frontend:latest ${DOCKERHUB_USERNAME}/employee-frontend:${BUILD_NUMBER}
                    docker tag three-tier-employee-app-pipeline-backend:latest ${DOCKERHUB_USERNAME}/employee-backend:${BUILD_NUMBER}
                    docker tag three-tier-employee-app-pipeline-mysql:latest ${DOCKERHUB_USERNAME}/employee-mysql:${BUILD_NUMBER}

                    docker tag three-tier-employee-app-pipeline-frontend:latest ${DOCKERHUB_USERNAME}/employee-frontend:latest
                    docker tag three-tier-employee-app-pipeline-backend:latest ${DOCKERHUB_USERNAME}/employee-backend:latest
                    docker tag three-tier-employee-app-pipeline-mysql:latest ${DOCKERHUB_USERNAME}/employee-mysql:latest
                '''
            }
        }

        stage('Push Images to Docker Hub') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-credentials',
                        usernameVariable: 'DOCKER_USER',
                        passwordVariable: 'DOCKER_PASSWORD'
                    )
                ]) {
                    sh '''
                        echo "$DOCKER_PASSWORD" | docker login -u "$DOCKER_USER" --password-stdin

                        docker push ${DOCKERHUB_USERNAME}/employee-frontend:${BUILD_NUMBER}
                        docker push ${DOCKERHUB_USERNAME}/employee-backend:${BUILD_NUMBER}
                        docker push ${DOCKERHUB_USERNAME}/employee-mysql:${BUILD_NUMBER}

                        docker push ${DOCKERHUB_USERNAME}/employee-frontend:latest
                        docker push ${DOCKERHUB_USERNAME}/employee-backend:latest
                        docker push ${DOCKERHUB_USERNAME}/employee-mysql:latest
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker compose down || true
                    docker compose up -d
                '''
            }
        }

        stage('Verify Deployment') {
            steps {
                sh 'docker compose ps'
            }
        }
    }

    post {
        always {
            sh 'docker logout || true'
        }

        success {
            echo 'Build, push, and deployment completed successfully.'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}