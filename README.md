**Nexus Notifier** is a general-purpose, event-driven notification microservice built with NestJS. It acts as a central hub that subscribes to Kafka topics from various services, processes events, and dispatches notifications (such as emails) based on a configurable decision engine.

## ✨ Key Features

-   **Centralized Notification Logic**: Decouples notification logic from your core business services.
-   **Kafka Integration**: Subscribes to multiple Kafka topics to consume events from across your infrastructure.
-   **Dynamic Email Templating**: Uses a powerful template engine (e.g., Handlebars) to inject dynamic data from Kafka payloads into email templates.
-   **Business Rule Decision Engine**: Empowers business users to configure notification rules through a UI, allowing for adaptable and dynamic dispatch logic without code changes.
-   **Real-time Frontend Updates**: Provides a real-time webhook (using Server-Sent Events) for front-end applications to display instant notifications.
-   **Scalable and Testable**: Built on the robust and modular architecture of NestJS, with full support for unit and end-to-end testing.
-   **Containerized**: Fully containerized with Docker for consistent development and production environments.
-   **Automated CI/CD**: Includes a Jenkins pipeline for automated building, testing, and deployment.

## 🚀 Technology Stack

-   **Framework**: [NestJS](https://nestjs.com/)
-   **Language**: TypeScript
-   **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
-   **Messaging**: [Apache Kafka](https://kafka.apache.org/)
-   **Templating Engine**: [Handlebars](https://handlebarsjs.com/)
-   **Real-time**: Server-Sent Events (SSE)
-   **Testing**: [Jest](https://jestjs.io/)
-   **CI/CD**: [Docker](https://www.docker.com/), [Jenkins](https://www.jenkins.io/)

## 🔧 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm or yarn
-   Docker and Docker Compose
-   An instance of Kafka and MongoDB running.

### Local Development Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/nexus-notifier.git
    cd nexus-notifier
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env` file in the root directory and populate it with the necessary configuration. See `.env.example` for required variables.
    ```ini
    # .env
    MONGO_URI=mongodb://localhost:27017/nexus-notifier
    KAFKA_BROKERS=localhost:9092
    KAFKA_CLIENT_ID=nexus-notifier
    KAFKA_CONSUMER_GROUP=nexus-notifier-group

    # SMTP Configuration for Email
    SMTP_HOST=smtp.example.com
    SMTP_USER=user@example.com
    SMTP_PASS=your-password
    SMTP_FROM="Your App" <noreply@example.com>
    ```

4.  **Run the application:**
    ```bash
    # Start the application in watch mode
    npm run start:dev
    ```
    The application will be running on `http://localhost:3000`.

### Running with Docker

You can also run the entire application stack using Docker Compose for a more isolated environment.

1.  **Build and start the containers:**
    ```bash
    docker-compose up --build -d
    ```

2.  **To stop the containers:**
    ```bash
    docker-compose down
    ```

## 🧪 Running Tests

This project uses Jest for unit and end-to-end testing.

```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e

# Run tests with coverage
npm run test:cov```

## 🏗️ CI/CD Pipeline

This project is configured for automated builds and deployments using a `Jenkinsfile`.

-   **Build**: The pipeline builds the production Docker image.
-   **Test**: It runs all unit and integration tests inside the Docker container to ensure reliability.
-   **Push**: On a successful build and test, the Docker image is pushed to a container registry (e.g., Docker Hub).
-   **Deploy**: The pipeline automatically deploys the new version to the target environment (e.g., an EC2 instance).

## 📖 API Usage

### Real-time Notifications (SSE)

Front-end applications can subscribe to real-time notifications by connecting to the SSE endpoint.

**Endpoint**: `GET /notifications/sse`

**Example Client-Side JavaScript:**
```javascript
const eventSource = new EventSource('http://localhost:3000/notifications/sse');

eventSource.onmessage = ({ data }) => {
  const notification = JSON.parse(data);
  console.log('New notification received:', notification);
  // Logic to display the notification to the user
};

eventSource.onerror = (err) => {
  console.error('EventSource failed:', err);
};