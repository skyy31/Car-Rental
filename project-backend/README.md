# SmartShop E-Commerce System

Full-stack e-commerce application with AI-powered chat assistant.

## Tech Stack

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.5.11
- **Java Version**: 25
- **Database**: MySQL (XAMPP)
- **ORM**: Spring Data JPA
- **Security**: Spring Security with JWT
- **AI Integration**: OpenAI GPT and Google Gemini
- **Port**: 8080

### Frontend (React)
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **UI Library**: Shadcn/ui + Radix UI
- **Styling**: Tailwind CSS
- **Port**: 5173 (development)

## Features

### Authentication
- User registration and login
- JWT-based authentication
- Role-based access (USER, ADMIN)

### Product Management
- CRUD operations for products
- REST API endpoints
- File upload support

### AI Chat Assistant
- Intelligent product queries
- Integration with OpenAI and Google Gemini
- Database-aware responses

## Setup Instructions

### Prerequisites
1. Java 25
2. MySQL (via XAMPP)
3. Node.js 18+
4. Git

### Database Setup
1. Start XAMPP and ensure MySQL is running
2. Create database: `smartshop_db`
3. Update `application.properties` with your MySQL credentials

### Backend Setup
1. Navigate to `backend-c` directory
2. Set environment variables:
   ```bash
   export OPENAI_API_KEY=your_openai_key
   export GEMINI_API_KEY=your_gemini_key
   ```
3. Run the application:
   ```bash
   ./mvnw spring-boot:run
   ```

### Frontend Setup
1. Navigate to `frontend` directory
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/v1/auth/register` - User registration
- `POST /api/v1/auth/login` - User login
- `POST /api/v1/auth/refresh-token` - Refresh JWT token

### Products
- `GET /api/v1/products` - Get all products
- `POST /api/v1/products` - Create product (ADMIN)
- `PUT /api/v1/products/{id}` - Update product (ADMIN)
- `DELETE /api/v1/products/{id}` - Delete product (ADMIN)

### AI Chat
- `POST /api/v1/ai/chat` - Ask AI assistant

### File Upload
- `POST /api/v1/files/upload` - Upload file
- `GET /api/v1/files/download/{filename}` - Download file

## Testing with Postman

Import the following collection structure:

### Authentication
```
POST http://localhost:8080/api/v1/auth/register
{
  "email": "user@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}

POST http://localhost:8080/api/v1/auth/login
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Products
```
GET http://localhost:8080/api/v1/products
Authorization: Bearer <jwt_token>

POST http://localhost:8080/api/v1/products
Authorization: Bearer <jwt_token>
{
  "name": "Sample Product",
  "stock": 100,
  "price": 29.99
}
```

### AI Chat
```
POST http://localhost:8080/api/v1/ai/chat
Authorization: Bearer <jwt_token>
{
  "question": "Berapa stok produk A?"
}
```

## Project Structure

```
backend-c/
├── src/main/java/com/backend/demo/
│   ├── controller/          # REST controllers
│   ├── dto/                 # Data transfer objects
│   ├── model/               # JPA entities
│   ├── repository/          # Data repositories
│   ├── security/            # Security configuration
│   └── service/             # Business logic
├── src/main/resources/
│   └── application.properties
└── frontend/                # React frontend
    ├── src/
    │   ├── components/      # UI components
    │   ├── pages/          # Page components
    │   └── lib/            # Utilities
    └── public/             # Static assets
```

## Environment Variables

Create `.env` file in backend-c directory:

```env
OPENAI_API_KEY=your_openai_api_key
GEMINI_API_KEY=your_gemini_api_key
```

## Development Notes

- Backend runs on port 8080
- Frontend runs on port 5173 (development)
- CORS is configured for frontend-backend communication
- JWT tokens are stored in HTTP-only cookies
- File uploads are stored in `uploads/` directory

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request