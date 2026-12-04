node {
    def app

    stage('Clone repository') {
        checkout scm
    }

    stage('Build image') {
        app = docker.build("kit3at/bookridge-backend:${env.BUILD_NUMBER}")
    }

    stage('Test image') {
        app.inside {
            sh 'npm test'
        }
    }

    if (env.BRANCH_NAME == 'main' && !env.CHANGE_ID) {
        stage('Push image') {
            docker.withRegistry(
                'https://index.docker.io/v1/',
                'dockerhub-credentials'
            ) {
                app.push("${env.BUILD_NUMBER}")
                app.push("latest")
            }
        }
	stage('Deploy to GKE') {
            sh "sed -i 's/bookridge-backend:latest/bookridge-backend:${env.BUILD_NUMBER}/g' k8s/deployment.yaml"
            withEnv([
                'PROJECT_ID=project-6fe540a4-9a30-4356-8ef',
                'CLUSTER_NAME=bookridge-gke',
                'LOCATION=asia-northeast3-a'
            ]) {
                sh '''
                  gcloud container clusters get-credentials $CLUSTER_NAME --zone $LOCATION --project $PROJECT_ID
                  kubectl apply -f k8s/deployment.yaml
                  kubectl rollout status deployment/bookridge-backend -n bookridge --timeout=300s
                '''
            }
        }
    }
}
