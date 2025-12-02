# BEVS Backend API

This is the FastAPI backend for the Biometric Examination Verification System (BEVS).

## Features

- JWT-based authentication
- Role-based access control (Admin, Invigilator, Student)
- Biometric face enrollment and verification
- Exam management
- Verification logging
- Academic year and trimester management

## Setup

1. Install dependencies:

```bash
pip install -r requirements.txt
```

2. Set environment variables:

```bash
export SECRET_KEY="your-secret-key-here"
export DATABASE_URL="sqlite:///./bevs.db"  # or your database URL
```

3. Run the server:

```bash
python main.py
```

The API will be available at `http://localhost:8000`

## API Documentation

Visit `http://localhost:8000/docs` for interactive API documentation.

## Sample Users

The system creates sample users on startup:

- **Admin**: admin@example.com / password
- **Invigilator**: invigilator@example.com / password
- **Student**: student@example.com / password

## Database

The system uses SQLAlchemy with SQLite by default. You can change the database URL via environment variables to use PostgreSQL or MySQL.

## Biometric Processing

The current implementation includes mock biometric processing functions. In a production environment, you would replace these with actual face recognition libraries like:

- `face_recognition`
- `dlib`
- `OpenCV` with deep learning models
- `FaceNet`
- `InsightFace`

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Role-based access control
- CORS protection
- Input validation with Pydantic

## API Endpoints

### Authentication

- `POST /api/register` - Register new user
- `POST /api/login` - User login
- `GET /api/me` - Get current user info

### Exams

- `GET /api/exams` - List all exams
- `POST /api/exams` - Create new exam (admin only)

### Biometrics

- `POST /api/enroll-face` - Enroll user's face
- `POST /api/verify-face` - Verify user's face

### Logs

- `GET /api/logs` - Get verification logs

### Academic

- `GET /api/academic-years` - List academic years
- `GET /api/trimesters` - List trimesters
