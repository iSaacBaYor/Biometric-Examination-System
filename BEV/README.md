# BEVS - Biometric Examination Verification System

A comprehensive web application for biometric-based student verification during examinations, featuring a complete admin backend and modern React frontend.

## 🎯 Overview

BEVS is a modern, secure, and scalable examination verification system that uses facial biometric technology to ensure student identity during exams. The system provides role-based access for administrators, invigilators, and students with comprehensive management capabilities.

## ✨ Features

### 🔐 Authentication & Security

- **JWT-based authentication** with secure token management
- **Role-based access control** (Admin, Invigilator, Student)
- **Biometric face recognition** for student verification
- **Session management** with configurable timeouts
- **Audit logging** for compliance and security

### 👨‍💼 Admin Portal

- **Dashboard** with real-time system metrics
- **User Management** - Create, edit, delete users
- **Exam Management** - Schedule and manage examinations
- **System Logs** - Comprehensive audit trail
- **Settings Management** - Configure system parameters
- **Reports & Analytics** - Verification statistics and data export
- **Biometric Management** - Monitor enrollment status

### 👨‍🏫 Invigilator Features

- **Exam Schedule** - View assigned examinations
- **Student Verification** - Real-time identity verification
- **Verification Logs** - Monitor verification attempts
- **Dashboard** - Exam-specific statistics

### 👨‍🎓 Student Features

- **Exam Registration** - Register for available exams
- **Biometric Enrollment** - Enroll facial biometric data
- **Exam List** - View upcoming and completed exams
- **Profile Management** - Update personal information
- **Verification** - Identity verification during exams

## 🏗️ Architecture

### Frontend (React + TypeScript)

- **React 18** with TypeScript for type safety
- **Vite** for fast development and building
- **TailwindCSS** for styling and responsive design
- **shadcn/ui** for consistent UI components
- **React Query** for efficient data fetching
- **React Router** for navigation
- **Biometric capture** using webcam integration

### Backend (FastAPI + Python)

- **FastAPI** for high-performance API development
- **SQLAlchemy ORM** with PostgreSQL database
- **JWT authentication** with bcrypt password hashing
- **Pydantic** for data validation and serialization
- **Background tasks** with Celery and Redis
- **OpenCV** for biometric processing
- **Comprehensive logging** and error handling

### Infrastructure

- **Docker** containerization for easy deployment
- **PostgreSQL** for reliable data storage
- **Redis** for caching and session management
- **Nginx** reverse proxy for production
- **Prometheus & Grafana** for monitoring (optional)

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm/yarn
- **Python** 3.11+
- **PostgreSQL** 13+ (or SQLite for development)
- **Redis** 6+ (optional, for caching)

### 🎯 Frontend Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start development server**

   ```bash
   npm run dev
   ```

3. **Access the application**
   - Frontend: http://localhost:5173
   - Use demo credentials to log in

### 🔧 Backend Setup

#### Option 1: Quick Start (Recommended)

**Linux/macOS:**

```bash
./start-backend.sh
```

**Windows:**

```batch
start-backend.bat
```

#### Option 2: Manual Setup

1. **Navigate to backend directory**

   ```bash
   cd backend
   ```

2. **Create virtual environment**

   ```bash
   python -m venv venv
   source venv/bin/activate  # Linux/macOS
   # or
   venv\Scripts\activate     # Windows
   ```

3. **Install dependencies**

   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment**

   ```bash
   cp ../.env.example .env
   # Edit .env with your settings
   ```

5. **Start the server**

   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

6. **Access the API**
   - API Server: http://localhost:8000
   - Documentation: http://localhost:8000/docs
   - Alternative Docs: http://localhost:8000/redoc

### 🐳 Docker Deployment

1. **Start all services**

   ```bash
   docker-compose up -d
   ```

2. **Check logs**

   ```bash
   docker-compose logs -f
   ```

3. **Stop services**
   ```bash
   docker-compose down
   ```

## 🔑 Default Credentials

| Role        | Email                      | Password       |
| ----------- | -------------------------- | -------------- |
| Admin       | admin@university.edu       | admin123       |
| Invigilator | invigilator@university.edu | invigilator123 |
| Student     | student@university.edu     | student123     |

⚠️ **Change these credentials in production!**

## 📚 API Documentation

The backend provides comprehensive API documentation:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **OpenAPI Schema**: http://localhost:8000/openapi.json

### Key Endpoints

#### Authentication

- `POST /api/login` - User authentication
- `GET /health` - Health check

#### Admin Management

- `GET /api/admin/dashboard` - System statistics
- `GET /api/admin/users` - User management
- `GET /api/admin/exams` - Exam management
- `GET /api/admin/logs` - System logs
- `GET /api/admin/settings` - System settings

#### Biometric Operations

- `POST /api/enroll-face` - Enroll facial biometric
- `POST /api/verify-face` - Verify identity

## 🛠️ Development

### Frontend Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Type checking
npm run typecheck

# Linting
npm run lint
```

### Backend Development

```bash
# Activate virtual environment
source venv/bin/activate

# Start development server
uvicorn main:app --reload

# Run tests
pytest

# Format code
black .

# Lint code
flake8
```

### Environment Variables

Create a `.env` file in the backend directory:

```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/bevs_db

# Security
SECRET_KEY=your-secret-key-here
ACCESS_TOKEN_EXPIRE_MINUTES=60

# Optional: Redis for caching
REDIS_URL=redis://localhost:6379/0

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

## 📁 Project Structure

```
bevs/
├── src/                     # Frontend source code
│   ├── components/          # React components
│   │   ├── ui/             # Base UI components
│   │   ├── layout/         # Layout components
│   │   └── biometrics/     # Biometric components
│   ├── pages/              # Page components
│   │   ├── admin/          # Admin pages
│   │   ├── invigilator/    # Invigilator pages
│   │   └── student/        # Student pages
│   ├── services/           # API services
│   ├── types/              # TypeScript types
│   └── lib/                # Utilities
├── backend/                # Backend source code
│   ├── main.py             # FastAPI application
│   ├── requirements.txt    # Python dependencies
│   ├── Dockerfile          # Docker configuration
│   └── README.md           # Backend documentation
├── docker-compose.yml      # Docker Compose configuration
├── start-backend.sh        # Backend starter script (Linux/macOS)
├── start-backend.bat       # Backend starter script (Windows)
└── README.md               # This file
```

## 🔧 Configuration

### System Settings

Admins can configure various system parameters:

- **General**: System name, maintenance mode, session timeout
- **Security**: Password policies, 2FA, biometric thresholds
- **Notifications**: Email/SMS preferences, exam reminders
- **Exams**: Duration limits, verification policies
- **Data**: Retention periods, backup settings

### Database Schema

The system uses a PostgreSQL database with the following main tables:

- **users** - User accounts and profiles
- **exams** - Examination details
- **biometric_data** - Facial biometric encodings
- **verification_logs** - Identity verification attempts
- **system_logs** - Audit trail and activity logs
- **system_settings** - Configurable parameters

## 🔒 Security Features

- **Password hashing** with bcrypt
- **JWT token** authentication
- **SQL injection** prevention
- **XSS protection** with input validation
- **CORS** configuration
- **Rate limiting** (configurable)
- **Audit logging** for compliance
- **Session management** with timeouts

## 📊 Monitoring & Analytics

### Dashboard Metrics

- User statistics by role
- Exam status overview
- Verification success rates
- Biometric enrollment progress
- Recent system activity

### Reports

- Verification statistics with date ranges
- User activity reports
- Exam participation analytics
- Data export in JSON/CSV formats

## 🚀 Production Deployment

### Requirements

- **Server**: 2+ CPU cores, 4GB+ RAM
- **Database**: PostgreSQL 13+
- **Reverse Proxy**: Nginx (recommended)
- **SSL/TLS**: Let's Encrypt or commercial certificate

### Deployment Steps

1. **Clone repository**

   ```bash
   git clone <repository-url>
   cd bevs
   ```

2. **Configure environment**

   ```bash
   cp .env.example .env
   # Edit .env with production settings
   ```

3. **Deploy with Docker**

   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

4. **Set up SSL/TLS**

   ```bash
   # Configure Nginx with SSL certificate
   ```

5. **Configure backup**
   ```bash
   # Set up database backup schedule
   ```

### Security Checklist

- [ ] Change default passwords
- [ ] Use strong SECRET_KEY
- [ ] Enable HTTPS/TLS
- [ ] Configure firewall
- [ ] Set up database backups
- [ ] Enable rate limiting
- [ ] Review CORS settings
- [ ] Configure monitoring

## 🧪 Testing

### Frontend Testing

```bash
# Run component tests
npm run test

# Run E2E tests
npm run test:e2e
```

### Backend Testing

```bash
# Run API tests
pytest

# Run with coverage
pytest --cov=.
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new features
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Documentation

- **API Docs**: Available at `/docs` when backend is running
- **Frontend Components**: Documented with Storybook (planned)

### Common Issues

**Backend not starting?**

- Check Python version (3.11+ required)
- Verify dependencies are installed
- Check database connection
- Review `.env` configuration

**Frontend connection issues?**

- Verify backend is running on port 8000
- Check CORS configuration
- Review browser console for errors

**Camera access denied?**

- Grant camera permissions in browser
- Use HTTPS in production
- Check browser compatibility

### Getting Help

- **Issues**: Create GitHub issues for bugs
- **Questions**: Use GitHub discussions
- **Security**: Email security concerns directly

---

**BEVS v2.0** - Built with ❤️ using React, FastAPI, and modern web technologies.
