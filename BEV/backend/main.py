from fastapi import FastAPI, HTTPException, Depends, status, UploadFile, File, Query
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, DateTime, Float, Boolean, ForeignKey, Text, func, desc, and_, or_
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session, relationship
from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
from typing import Optional, List, Dict, Any
import os
import json
import base64
import cv2
import numpy as np
from pydantic import BaseModel, EmailStr
import uvicorn
from enum import Enum

# Configuration
SECRET_KEY = os.getenv("SECRET_KEY", "bevs-secret-key-2024")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./bevs.db")

# Database setup
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False} if "sqlite" in DATABASE_URL else {})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Security
security = HTTPBearer()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# FastAPI app
app = FastAPI(
    title="BEVS Admin API",
    description="Comprehensive Admin Backend for Biometric Examination Verification System",
    version="2.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "http://localhost:8081"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Enums
class UserRole(str, Enum):
    ADMIN = "admin"
    INVIGILATOR = "invigilator"
    STUDENT = "student"

class ExamStatus(str, Enum):
    UPCOMING = "upcoming"
    IN_PROGRESS = "in-progress"
    COMPLETED = "completed"
    CANCELLED = "cancelled"

class VerificationStatus(str, Enum):
    SUCCESS = "success"
    FAILED = "failed"
    PENDING = "pending"

class LogLevel(str, Enum):
    INFO = "info"
    WARNING = "warning"
    ERROR = "error"
    SUCCESS = "success"

class BiometricStatus(str, Enum):
    NOT_ENROLLED = "not-enrolled"
    ENROLLED = "enrolled"
    PENDING = "pending"

# Database Models
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String)
    student_id = Column(String, nullable=True, unique=True)
    employee_id = Column(String, nullable=True, unique=True)
    program = Column(String, nullable=True)
    semester = Column(String, nullable=True)
    department = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    address = Column(Text, nullable=True)
    profile_image = Column(String, nullable=True)
    is_active = Column(Boolean, default=True)
    last_login = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    biometric_data = relationship("BiometricData", back_populates="user", cascade="all, delete-orphan")
    verification_logs = relationship("VerificationLog", back_populates="student")
    created_exams = relationship("Exam", back_populates="created_by")

class Exam(Base):
    __tablename__ = "exams"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    course_code = Column(String, index=True)
    description = Column(Text, nullable=True)
    date = Column(String)
    start_time = Column(String)
    end_time = Column(String)
    duration_minutes = Column(Integer)
    location = Column(String)
    status = Column(String, default=ExamStatus.UPCOMING.value)
    max_participants = Column(Integer, nullable=True)
    instructions = Column(Text, nullable=True)
    created_by_id = Column(Integer, ForeignKey("users.id"))
    academic_year = Column(String, nullable=True)
    trimester = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    verification_logs = relationship("VerificationLog", back_populates="exam")
    created_by = relationship("User", back_populates="created_exams")

class BiometricData(Base):
    __tablename__ = "biometric_data"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    face_encoding = Column(Text)  # JSON encoded face features
    image_path = Column(String, nullable=True)
    quality_score = Column(Float, nullable=True)
    enrolled_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    user = relationship("User", back_populates="biometric_data")

class VerificationLog(Base):
    __tablename__ = "verification_logs"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("users.id"))
    exam_id = Column(Integer, ForeignKey("exams.id"))
    timestamp = Column(DateTime, default=datetime.utcnow)
    status = Column(String)
    confidence = Column(Float, nullable=True)
    details = Column(String, nullable=True)
    ip_address = Column(String, nullable=True)
    user_agent = Column(String, nullable=True)
    verification_image_path = Column(String, nullable=True)

    # Relationships
    student = relationship("User", back_populates="verification_logs")
    exam = relationship("Exam", back_populates="verification_logs")

class SystemLog(Base):
    __tablename__ = "system_logs"

    id = Column(Integer, primary_key=True, index=True)
    level = Column(String, index=True)
    category = Column(String, index=True)  # auth, system, user, exam, security, admin
    action = Column(String, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    user_role = Column(String, nullable=True)
    details = Column(Text)
    ip_address = Column(String, nullable=True)
    user_agent = Column(String, nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)

class SystemSettings(Base):
    __tablename__ = "system_settings"

    id = Column(Integer, primary_key=True, index=True)
    key = Column(String, unique=True, index=True)
    value = Column(Text)
    description = Column(Text, nullable=True)
    category = Column(String, index=True)  # general, security, notifications, exam, data
    updated_by_id = Column(Integer, ForeignKey("users.id"))
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class AcademicYear(Base):
    __tablename__ = "academic_years"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, unique=True, index=True)
    start_date = Column(String)
    end_date = Column(String)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

class Trimester(Base):
    __tablename__ = "trimesters"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    academic_year_id = Column(Integer, ForeignKey("academic_years.id"))
    start_date = Column(String)
    end_date = Column(String)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

# Pydantic Models
class Token(BaseModel):
    access_token: str
    token_type: str
    user: dict

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: UserRole
    student_id: Optional[str] = None
    employee_id: Optional[str] = None
    program: Optional[str] = None
    semester: Optional[str] = None
    department: Optional[str] = None
    phone: Optional[str] = None

class UserUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    role: Optional[UserRole] = None
    student_id: Optional[str] = None
    employee_id: Optional[str] = None
    program: Optional[str] = None
    semester: Optional[str] = None
    department: Optional[str] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    is_active: Optional[bool] = None

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    role: str
    student_id: Optional[str]
    employee_id: Optional[str]
    program: Optional[str]
    semester: Optional[str]
    department: Optional[str]
    phone: Optional[str]
    is_active: bool
    last_login: Optional[datetime]
    created_at: datetime
    biometric_status: Optional[str] = None

class ExamCreate(BaseModel):
    title: str
    course_code: str
    description: Optional[str] = None
    date: str
    start_time: str
    end_time: str
    duration_minutes: int
    location: str
    max_participants: Optional[int] = None
    instructions: Optional[str] = None
    academic_year: Optional[str] = None
    trimester: Optional[str] = None

class ExamUpdate(BaseModel):
    title: Optional[str] = None
    course_code: Optional[str] = None
    description: Optional[str] = None
    date: Optional[str] = None
    start_time: Optional[str] = None
    end_time: Optional[str] = None
    duration_minutes: Optional[int] = None
    location: Optional[str] = None
    status: Optional[ExamStatus] = None
    max_participants: Optional[int] = None
    instructions: Optional[str] = None
    academic_year: Optional[str] = None
    trimester: Optional[str] = None

class ExamResponse(BaseModel):
    id: int
    title: str
    course_code: str
    description: Optional[str]
    date: str
    start_time: str
    end_time: str
    duration_minutes: int
    location: str
    status: str
    max_participants: Optional[int]
    instructions: Optional[str]
    academic_year: Optional[str]
    trimester: Optional[str]
    created_at: datetime
    created_by: Optional[str] = None
    participant_count: Optional[int] = 0

class SystemLogResponse(BaseModel):
    id: int
    level: str
    category: str
    action: str
    user: Optional[str]
    user_role: Optional[str]
    details: str
    ip_address: Optional[str]
    timestamp: datetime

class DashboardStats(BaseModel):
    total_users: int
    total_students: int
    total_invigilators: int
    total_exams: int
    upcoming_exams: int
    completed_exams: int
    total_verifications: int
    successful_verifications: int
    failed_verifications: int
    biometric_enrolled: int
    recent_activity: List[Dict[str, Any]]

class SettingsUpdate(BaseModel):
    system_name: Optional[str] = None
    maintenance_mode: Optional[bool] = None
    max_login_attempts: Optional[int] = None
    session_timeout: Optional[int] = None
    require_two_factor: Optional[bool] = None
    password_min_length: Optional[int] = None
    biometric_threshold: Optional[float] = None
    email_notifications: Optional[bool] = None
    exam_duration_limit: Optional[int] = None
    data_retention_period: Optional[int] = None

# Database session dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Authentication functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception

    user = db.query(User).filter(User.email == email).first()
    if user is None:
        raise credentials_exception
    return user

def require_admin(current_user: User = Depends(get_current_user)):
    if current_user.role != UserRole.ADMIN.value:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin access required"
        )
    return current_user

# Logging function
def log_activity(db: Session, level: str, category: str, action: str, details: str,
                user_id: Optional[int] = None, user_role: Optional[str] = None,
                ip_address: Optional[str] = None, user_agent: Optional[str] = None):
    log_entry = SystemLog(
        level=level,
        category=category,
        action=action,
        user_id=user_id,
        user_role=user_role,
        details=details,
        ip_address=ip_address,
        user_agent=user_agent
    )
    db.add(log_entry)
    db.commit()

# API Endpoints

@app.get("/")
async def root():
    return {"message": "BEVS Admin API v2.0 - Comprehensive Backend"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

# Authentication endpoints
@app.post("/api/login", response_model=Token)
async def login(email: str, password: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == email, User.is_active == True).first()
    if not user or not verify_password(password, user.hashed_password):
        log_activity(db, LogLevel.WARNING.value, "auth", "Failed Login",
                    f"Failed login attempt for email: {email}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )

    # Update last login
    user.last_login = datetime.utcnow()
    db.commit()

    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )

    log_activity(db, LogLevel.INFO.value, "auth", "User Login",
                f"User {user.name} logged in", user.id, user.role)

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role
        }
    }

@app.post("/api/login/student", response_model=Token)
async def login_student(student_id: str, password: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(
        User.student_id == student_id,
        User.role == UserRole.STUDENT.value,
        User.is_active == True
    ).first()

    if not user or not verify_password(password, user.hashed_password):
        log_activity(db, LogLevel.WARNING.value, "auth", "Failed Student Login",
                    f"Failed student login attempt for student ID: {student_id}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid student ID or password"
        )

    # Update last login
    user.last_login = datetime.utcnow()
    db.commit()

    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )

    log_activity(db, LogLevel.INFO.value, "auth", "Student Login",
                f"Student {user.name} logged in with student ID: {student_id}", user.id, user.role)

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role,
            "student_id": user.student_id
        }
    }

# Admin Dashboard
@app.get("/api/admin/dashboard", response_model=DashboardStats)
async def get_dashboard_stats(current_user: User = Depends(require_admin), db: Session = Depends(get_db)):
    # Get basic counts
    total_users = db.query(User).filter(User.is_active == True).count()
    total_students = db.query(User).filter(User.role == UserRole.STUDENT.value, User.is_active == True).count()
    total_invigilators = db.query(User).filter(User.role == UserRole.INVIGILATOR.value, User.is_active == True).count()
    total_exams = db.query(Exam).count()
    upcoming_exams = db.query(Exam).filter(Exam.status == ExamStatus.UPCOMING.value).count()
    completed_exams = db.query(Exam).filter(Exam.status == ExamStatus.COMPLETED.value).count()

    # Verification stats
    total_verifications = db.query(VerificationLog).count()
    successful_verifications = db.query(VerificationLog).filter(VerificationLog.status == VerificationStatus.SUCCESS.value).count()
    failed_verifications = db.query(VerificationLog).filter(VerificationLog.status == VerificationStatus.FAILED.value).count()

    # Biometric enrollment stats
    biometric_enrolled = db.query(BiometricData).count()

    # Recent activity (last 10 activities)
    recent_logs = db.query(SystemLog).order_by(desc(SystemLog.timestamp)).limit(10).all()
    recent_activity = []
    for log in recent_logs:
        user = db.query(User).filter(User.id == log.user_id).first() if log.user_id else None
        recent_activity.append({
            "id": log.id,
            "action": log.action,
            "user": user.name if user else "System",
            "timestamp": log.timestamp,
            "level": log.level,
            "category": log.category
        })

    log_activity(db, LogLevel.INFO.value, "admin", "Dashboard Access",
                "Admin accessed dashboard", current_user.id, current_user.role)

    return DashboardStats(
        total_users=total_users,
        total_students=total_students,
        total_invigilators=total_invigilators,
        total_exams=total_exams,
        upcoming_exams=upcoming_exams,
        completed_exams=completed_exams,
        total_verifications=total_verifications,
        successful_verifications=successful_verifications,
        failed_verifications=failed_verifications,
        biometric_enrolled=biometric_enrolled,
        recent_activity=recent_activity
    )

# User Management
@app.get("/api/admin/users", response_model=List[UserResponse])
async def get_users(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    role: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    query = db.query(User)

    if role:
        query = query.filter(User.role == role)

    if search:
        query = query.filter(
            or_(
                User.name.contains(search),
                User.email.contains(search),
                User.student_id.contains(search) if search else False,
                User.employee_id.contains(search) if search else False
            )
        )

    users = query.offset(skip).limit(limit).all()

    # Add biometric status
    result = []
    for user in users:
        biometric_data = db.query(BiometricData).filter(BiometricData.user_id == user.id).first()
        user_dict = user.__dict__.copy()
        user_dict['biometric_status'] = BiometricStatus.ENROLLED.value if biometric_data else BiometricStatus.NOT_ENROLLED.value
        result.append(UserResponse(**user_dict))

    log_activity(db, LogLevel.INFO.value, "admin", "Users List Access",
                f"Admin accessed users list", current_user.id, current_user.role)

    return result

@app.post("/api/admin/users", response_model=UserResponse)
async def create_user(
    user_data: UserCreate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    # Check if email already exists
    existing_user = db.query(User).filter(User.email == user_data.email).first()
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    # Check if student_id already exists (for students)
    if user_data.student_id:
        existing_student = db.query(User).filter(User.student_id == user_data.student_id).first()
        if existing_student:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Student ID already exists"
            )

    # Check if employee_id already exists (for staff)
    if user_data.employee_id:
        existing_employee = db.query(User).filter(User.employee_id == user_data.employee_id).first()
        if existing_employee:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Employee ID already exists"
            )

    hashed_password = get_password_hash(user_data.password)

    new_user = User(
        name=user_data.name,
        email=user_data.email,
        hashed_password=hashed_password,
        role=user_data.role.value,
        student_id=user_data.student_id,
        employee_id=user_data.employee_id,
        program=user_data.program,
        semester=user_data.semester,
        department=user_data.department,
        phone=user_data.phone
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    log_activity(db, LogLevel.SUCCESS.value, "admin", "User Created",
                f"Admin created new {user_data.role.value} user: {user_data.name}",
                current_user.id, current_user.role)

    return UserResponse(**new_user.__dict__, biometric_status=BiometricStatus.NOT_ENROLLED.value)

@app.put("/api/admin/users/{user_id}", response_model=UserResponse)
async def update_user(
    user_id: int,
    user_data: UserUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    # Update fields
    for field, value in user_data.dict(exclude_unset=True).items():
        setattr(user, field, value)

    user.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(user)

    log_activity(db, LogLevel.INFO.value, "admin", "User Updated",
                f"Admin updated user: {user.name}", current_user.id, current_user.role)

    biometric_data = db.query(BiometricData).filter(BiometricData.user_id == user.id).first()
    biometric_status = BiometricStatus.ENROLLED.value if biometric_data else BiometricStatus.NOT_ENROLLED.value

    return UserResponse(**user.__dict__, biometric_status=biometric_status)

@app.delete("/api/admin/users/{user_id}")
async def delete_user(
    user_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    user = db.query(User).filter(User.id == user_id).first()
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )

    if user.id == current_user.id:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Cannot delete your own account"
        )

    user_name = user.name
    db.delete(user)
    db.commit()

    log_activity(db, LogLevel.WARNING.value, "admin", "User Deleted",
                f"Admin deleted user: {user_name}", current_user.id, current_user.role)

    return {"message": "User deleted successfully"}

# Exam Management
@app.get("/api/admin/exams", response_model=List[ExamResponse])
async def get_exams(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    status: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    query = db.query(Exam)

    if status:
        query = query.filter(Exam.status == status)

    if search:
        query = query.filter(
            or_(
                Exam.title.contains(search),
                Exam.course_code.contains(search),
                Exam.location.contains(search)
            )
        )

    exams = query.order_by(desc(Exam.created_at)).offset(skip).limit(limit).all()

    # Add creator name and participant count
    result = []
    for exam in exams:
        creator = db.query(User).filter(User.id == exam.created_by_id).first()
        participant_count = db.query(VerificationLog).filter(VerificationLog.exam_id == exam.id).count()

        exam_dict = exam.__dict__.copy()
        exam_dict['created_by'] = creator.name if creator else None
        exam_dict['participant_count'] = participant_count
        result.append(ExamResponse(**exam_dict))

    return result

@app.post("/api/admin/exams", response_model=ExamResponse)
async def create_exam(
    exam_data: ExamCreate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    new_exam = Exam(
        **exam_data.dict(),
        created_by_id=current_user.id
    )

    db.add(new_exam)
    db.commit()
    db.refresh(new_exam)

    log_activity(db, LogLevel.SUCCESS.value, "admin", "Exam Created",
                f"Admin created exam: {exam_data.title}", current_user.id, current_user.role)

    return ExamResponse(**new_exam.__dict__, created_by=current_user.name, participant_count=0)

@app.put("/api/admin/exams/{exam_id}", response_model=ExamResponse)
async def update_exam(
    exam_id: int,
    exam_data: ExamUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    exam = db.query(Exam).filter(Exam.id == exam_id).first()
    if not exam:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Exam not found"
        )

    # Update fields
    for field, value in exam_data.dict(exclude_unset=True).items():
        setattr(exam, field, value)

    exam.updated_at = datetime.utcnow()
    db.commit()
    db.refresh(exam)

    log_activity(db, LogLevel.INFO.value, "admin", "Exam Updated",
                f"Admin updated exam: {exam.title}", current_user.id, current_user.role)

    creator = db.query(User).filter(User.id == exam.created_by_id).first()
    participant_count = db.query(VerificationLog).filter(VerificationLog.exam_id == exam.id).count()

    return ExamResponse(**exam.__dict__, created_by=creator.name if creator else None, participant_count=participant_count)

@app.delete("/api/admin/exams/{exam_id}")
async def delete_exam(
    exam_id: int,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    exam = db.query(Exam).filter(Exam.id == exam_id).first()
    if not exam:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Exam not found"
        )

    exam_title = exam.title
    db.delete(exam)
    db.commit()

    log_activity(db, LogLevel.WARNING.value, "admin", "Exam Deleted",
                f"Admin deleted exam: {exam_title}", current_user.id, current_user.role)

    return {"message": "Exam deleted successfully"}

# System Logs
@app.get("/api/admin/logs", response_model=List[SystemLogResponse])
async def get_system_logs(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    level: Optional[str] = Query(None),
    category: Optional[str] = Query(None),
    search: Optional[str] = Query(None),
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    query = db.query(SystemLog)

    if level:
        query = query.filter(SystemLog.level == level)

    if category:
        query = query.filter(SystemLog.category == category)

    if search:
        query = query.filter(
            or_(
                SystemLog.action.contains(search),
                SystemLog.details.contains(search)
            )
        )

    logs = query.order_by(desc(SystemLog.timestamp)).offset(skip).limit(limit).all()

    # Add user names
    result = []
    for log in logs:
        user = db.query(User).filter(User.id == log.user_id).first() if log.user_id else None
        log_dict = log.__dict__.copy()
        log_dict['user'] = user.name if user else None
        result.append(SystemLogResponse(**log_dict))

    return result

# System Settings
@app.get("/api/admin/settings")
async def get_system_settings(
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    settings = db.query(SystemSettings).all()

    # Convert to dictionary
    settings_dict = {}
    for setting in settings:
        try:
            # Try to parse as JSON
            value = json.loads(setting.value)
        except:
            # If not JSON, use as string
            value = setting.value

        settings_dict[setting.key] = value

    # Provide defaults if not set
    defaults = {
        "system_name": "BEVS - Biometric Exam Verification System",
        "maintenance_mode": False,
        "max_login_attempts": 3,
        "session_timeout": 30,
        "require_two_factor": False,
        "password_min_length": 8,
        "biometric_threshold": 0.85,
        "email_notifications": True,
        "exam_duration_limit": 180,
        "data_retention_period": 365
    }

    for key, default_value in defaults.items():
        if key not in settings_dict:
            settings_dict[key] = default_value

    return settings_dict

@app.put("/api/admin/settings")
async def update_system_settings(
    settings_data: SettingsUpdate,
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    for key, value in settings_data.dict(exclude_unset=True).items():
        # Check if setting exists
        setting = db.query(SystemSettings).filter(SystemSettings.key == key).first()

        if setting:
            setting.value = json.dumps(value)
            setting.updated_by_id = current_user.id
            setting.updated_at = datetime.utcnow()
        else:
            # Create new setting
            new_setting = SystemSettings(
                key=key,
                value=json.dumps(value),
                category="general",
                updated_by_id=current_user.id
            )
            db.add(new_setting)

    db.commit()

    log_activity(db, LogLevel.INFO.value, "admin", "Settings Updated",
                "Admin updated system settings", current_user.id, current_user.role)

    return {"message": "Settings updated successfully"}

# Reports and Analytics
@app.get("/api/admin/reports/verification-stats")
async def get_verification_stats(
    start_date: Optional[str] = Query(None),
    end_date: Optional[str] = Query(None),
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    query = db.query(VerificationLog)

    if start_date:
        query = query.filter(VerificationLog.timestamp >= start_date)
    if end_date:
        query = query.filter(VerificationLog.timestamp <= end_date)

    total_verifications = query.count()
    successful = query.filter(VerificationLog.status == VerificationStatus.SUCCESS.value).count()
    failed = query.filter(VerificationLog.status == VerificationStatus.FAILED.value).count()

    # Get daily stats for the last 30 days
    thirty_days_ago = datetime.utcnow() - timedelta(days=30)
    daily_stats = db.query(
        func.date(VerificationLog.timestamp).label('date'),
        func.count(VerificationLog.id).label('count'),
        func.sum(func.case([(VerificationLog.status == VerificationStatus.SUCCESS.value, 1)], else_=0)).label('successful')
    ).filter(
        VerificationLog.timestamp >= thirty_days_ago
    ).group_by(
        func.date(VerificationLog.timestamp)
    ).all()

    return {
        "total_verifications": total_verifications,
        "successful_verifications": successful,
        "failed_verifications": failed,
        "success_rate": (successful / total_verifications * 100) if total_verifications > 0 else 0,
        "daily_stats": [
            {
                "date": stat.date.strftime("%Y-%m-%d"),
                "total": stat.count,
                "successful": stat.successful,
                "failed": stat.count - stat.successful
            }
            for stat in daily_stats
        ]
    }

@app.get("/api/admin/reports/export")
async def export_data(
    data_type: str = Query(..., description="Type of data to export: users, exams, logs, verifications"),
    format: str = Query("json", description="Export format: json, csv"),
    current_user: User = Depends(require_admin),
    db: Session = Depends(get_db)
):
    if data_type == "users":
        data = db.query(User).all()
        result = [
            {
                "id": user.id,
                "name": user.name,
                "email": user.email,
                "role": user.role,
                "created_at": user.created_at.isoformat(),
                "last_login": user.last_login.isoformat() if user.last_login else None
            }
            for user in data
        ]
    elif data_type == "exams":
        data = db.query(Exam).all()
        result = [
            {
                "id": exam.id,
                "title": exam.title,
                "course_code": exam.course_code,
                "date": exam.date,
                "start_time": exam.start_time,
                "end_time": exam.end_time,
                "location": exam.location,
                "status": exam.status,
                "created_at": exam.created_at.isoformat()
            }
            for exam in data
        ]
    elif data_type == "logs":
        data = db.query(SystemLog).order_by(desc(SystemLog.timestamp)).limit(1000).all()
        result = [
            {
                "id": log.id,
                "level": log.level,
                "category": log.category,
                "action": log.action,
                "details": log.details,
                "timestamp": log.timestamp.isoformat()
            }
            for log in data
        ]
    elif data_type == "verifications":
        data = db.query(VerificationLog).order_by(desc(VerificationLog.timestamp)).limit(1000).all()
        result = [
            {
                "id": verification.id,
                "student_id": verification.student_id,
                "exam_id": verification.exam_id,
                "status": verification.status,
                "confidence": verification.confidence,
                "timestamp": verification.timestamp.isoformat()
            }
            for verification in data
        ]
    else:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid data type"
        )

    log_activity(db, LogLevel.INFO.value, "admin", "Data Export",
                f"Admin exported {data_type} data", current_user.id, current_user.role)

    return {
        "data_type": data_type,
        "format": format,
        "count": len(result),
        "exported_at": datetime.utcnow().isoformat(),
        "data": result
    }

# Biometric management
@app.post("/api/enroll-face")
async def enroll_face(
    image_data: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    try:
        # In a real implementation, you would process the face image
        # For now, we'll just store a mock encoding
        mock_encoding = json.dumps([0.1, 0.2, 0.3])  # Mock face encoding

        # Check if user already has biometric data
        existing_biometric = db.query(BiometricData).filter(BiometricData.user_id == current_user.id).first()

        if existing_biometric:
            existing_biometric.face_encoding = mock_encoding
            existing_biometric.updated_at = datetime.utcnow()
        else:
            biometric_data = BiometricData(
                user_id=current_user.id,
                face_encoding=mock_encoding,
                quality_score=0.95
            )
            db.add(biometric_data)

        db.commit()

        log_activity(db, LogLevel.SUCCESS.value, "biometric", "Face Enrolled",
                    f"User {current_user.name} enrolled face biometric",
                    current_user.id, current_user.role)

        return {"success": True, "message": "Face enrolled successfully"}

    except Exception as e:
        log_activity(db, LogLevel.ERROR.value, "biometric", "Face Enrollment Failed",
                    f"Face enrollment failed for {current_user.name}: {str(e)}",
                    current_user.id, current_user.role)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to enroll face"
        )

@app.post("/api/verify-face")
async def verify_face(
    student_id: int,
    image_data: str,
    exam_id: Optional[int] = None,
    db: Session = Depends(get_db)
):
    try:
        # Get student's biometric data
        biometric_data = db.query(BiometricData).filter(BiometricData.user_id == student_id).first()

        if not biometric_data:
            return {
                "success": False,
                "verified": False,
                "confidence": 0.0,
                "message": "No biometric data found for student"
            }

        # Mock verification (in real implementation, compare with stored encoding)
        import random
        confidence = random.uniform(0.75, 0.95)
        verified = confidence > 0.8

        # Log verification attempt
        verification_log = VerificationLog(
            student_id=student_id,
            exam_id=exam_id,
            status=VerificationStatus.SUCCESS.value if verified else VerificationStatus.FAILED.value,
            confidence=confidence,
            details="Face verification completed"
        )
        db.add(verification_log)
        db.commit()

        student = db.query(User).filter(User.id == student_id).first()
        log_activity(db, LogLevel.INFO.value, "verification", "Face Verification",
                    f"Face verification for {student.name if student else 'Unknown'}: {'Success' if verified else 'Failed'}")

        return {
            "success": True,
            "verified": verified,
            "confidence": confidence,
            "message": "Verification completed successfully"
        }

    except Exception as e:
        log_activity(db, LogLevel.ERROR.value, "verification", "Face Verification Error",
                    f"Face verification error: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to verify face"
        )

# Academic periods
@app.get("/api/academic-years")
async def get_academic_years(db: Session = Depends(get_db)):
    years = db.query(AcademicYear).filter(AcademicYear.is_active == True).all()
    return [
        {
            "id": str(year.id),
            "name": year.name,
            "start_date": year.start_date,
            "end_date": year.end_date
        }
        for year in years
    ]

@app.get("/api/trimesters")
async def get_trimesters(academic_year_id: Optional[str] = Query(None), db: Session = Depends(get_db)):
    query = db.query(Trimester).filter(Trimester.is_active == True)

    if academic_year_id:
        query = query.filter(Trimester.academic_year_id == int(academic_year_id))

    trimesters = query.all()
    return [
        {
            "id": str(trimester.id),
            "name": trimester.name,
            "academic_year_id": str(trimester.academic_year_id),
            "start_date": trimester.start_date,
            "end_date": trimester.end_date
        }
        for trimester in trimesters
    ]

# Initialize database and create sample data
@app.on_event("startup")
async def startup_event():
    # Create tables
    Base.metadata.create_all(bind=engine)

    # Create sample data
    db = SessionLocal()
    try:
        # Check if admin user exists
        admin_user = db.query(User).filter(User.email == "admin@university.edu").first()
        if not admin_user:
            # Create admin user
            admin_user = User(
                name="System Administrator",
                email="admin@university.edu",
                hashed_password=get_password_hash("admin123"),
                role=UserRole.ADMIN.value,
                employee_id="EMP-001",
                department="IT Department"
            )
            db.add(admin_user)

            # Create sample academic years
            academic_year_1 = AcademicYear(
                name="2023/2024",
                start_date="2023-09-01",
                end_date="2024-08-31"
            )
            academic_year_2 = AcademicYear(
                name="2024/2025",
                start_date="2024-09-01",
                end_date="2025-08-31"
            )
            db.add(academic_year_1)
            db.add(academic_year_2)
            db.commit()

            # Create sample trimesters
            trimesters = [
                Trimester(name="First Trimester", academic_year_id=1, start_date="2023-09-01", end_date="2023-12-15"),
                Trimester(name="Second Trimester", academic_year_id=1, start_date="2024-01-10", end_date="2024-04-20"),
                Trimester(name="Third Trimester", academic_year_id=1, start_date="2024-05-01", end_date="2024-08-15"),
                Trimester(name="First Trimester", academic_year_id=2, start_date="2024-09-01", end_date="2024-12-15"),
                Trimester(name="Second Trimester", academic_year_id=2, start_date="2025-01-10", end_date="2025-04-20"),
                Trimester(name="Third Trimester", academic_year_id=2, start_date="2025-05-01", end_date="2025-08-15"),
            ]
            for trimester in trimesters:
                db.add(trimester)

            # Create sample users
            sample_users = [
                User(
                    name="John Invigilator",
                    email="invigilator@university.edu",
                    hashed_password=get_password_hash("invigilator123"),
                    role=UserRole.INVIGILATOR.value,
                    employee_id="EMP-002",
                    department="Academic Affairs"
                ),
                User(
                    name="Alice Student",
                    email="student@university.edu",
                    hashed_password=get_password_hash("student123"),
                    role=UserRole.STUDENT.value,
                    student_id="ST-2024001",
                    program="Computer Science",
                    semester="6th Semester"
                )
            ]

            for user in sample_users:
                db.add(user)

            db.commit()

            # Create sample exams
            sample_exam = Exam(
                title="Introduction to Programming",
                course_code="CS101",
                description="Basic programming concepts and algorithms",
                date="2024-02-15",
                start_time="09:00",
                end_time="11:00",
                duration_minutes=120,
                location="Computer Lab A",
                created_by_id=admin_user.id,
                academic_year="2024/2025",
                trimester="First Trimester"
            )
            db.add(sample_exam)

            # Initialize system settings
            default_settings = [
                SystemSettings(key="system_name", value='"BEVS - Biometric Exam Verification System"', category="general"),
                SystemSettings(key="maintenance_mode", value="false", category="general"),
                SystemSettings(key="max_login_attempts", value="3", category="security"),
                SystemSettings(key="session_timeout", value="30", category="security"),
                SystemSettings(key="password_min_length", value="8", category="security"),
                SystemSettings(key="biometric_threshold", value="0.85", category="security"),
                SystemSettings(key="email_notifications", value="true", category="notifications"),
                SystemSettings(key="exam_duration_limit", value="180", category="exam"),
                SystemSettings(key="data_retention_period", value="365", category="data")
            ]

            for setting in default_settings:
                db.add(setting)

            db.commit()

            print("✅ Sample data created successfully!")

    except Exception as e:
        print(f"❌ Error creating sample data: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
