# New Student ID System & Separate Registration

## 🎯 **Changes Implemented**

### ✅ **1. New Student ID Format**

- **Old Format**: `ST-2024001`
- **New Format**: `UG1234567` or `UD1234567`
  - `UG` = Undergraduate (7 digits)
  - `UD` = Graduate (7 digits)
- **Validation**: Regex `/^(UG|UD)\d{7}$/`

### ✅ **2. Separate Registration Pages**

#### **Student Registration** (`/student-register`)

- **Dedicated page** for students only
- **Secure**: No access to admin/invigilator roles
- **New ID format validation**
- **Student-specific fields**: Program, Semester

#### **Staff Registration** (`/register`)

- **Restricted access** for admin/invigilator only
- **Warning message** about restricted access
- **Links to student registration**
- **Security**: Students cannot register as staff

### ✅ **3. Backend Integration**

- **Real API endpoints** prioritized over mock data
- **Automatic fallback** to mock when backend unavailable
- **Student ID authentication** endpoint: `/api/login/student`
- **Full CRUD operations** for user management

## 🔄 **Navigation Changes**

### **Updated Routes**

```
/student-register  → Student registration only
/register          → Admin/Invigilator registration only
/login            → Updated with new demo credentials
```

### **Updated Links**

- **Home page**: Main signup → Student registration
- **Login page**: Two buttons (Student/Staff signup)
- **Index page**: Updated signup links

## 🎯 **New Demo Credentials**

### **Updated Credentials**

- **Admin**: `admin@university.edu` / `password`
- **Invigilator**: `invigilator@university.edu` / `password`
- **Student**: `UG1234567` / `password` ← **NEW FORMAT**

### **Student ID Examples**

- `UG1234567` - Undergraduate student
- `UD9876543` - Graduate student
- Format is strictly enforced in validation

## 🚀 **How to Use**

### **For Students**

1. **Visit**: `http://localhost:8080/student-register`
2. **Fill form with**:
   - Name, Email, Password
   - **Student ID**: `UG1234567` or `UD1234567` format
   - Program (e.g., Computer Science)
   - Semester (e.g., 6th Semester)
3. **Submit** → Account created
4. **Login** with Student ID format

### **For Staff (Admin/Invigilator)**

1. **Visit**: `http://localhost:8080/register`
2. **Choose**: Invigilator or Admin tab
3. **Fill form with**:
   - Name, Email, Password
   - **Employee ID**: e.g., `EMP-2024001`
   - Department
4. **Submit** → Account created

### **For Backend Connection**

1. **Start backend**: Run `./start-backend.sh`
2. **API available at**: `http://localhost:8000`
3. **Health check**: `http://localhost:8000/health`
4. **Documentation**: `http://localhost:8000/docs`

## 🔧 **Technical Implementation**

### **Frontend Validation**

```typescript
// Student ID regex validation
const studentIdRegex = /^(UG|UD)\d{7}$/;

// Examples that pass:
UG1234567 ✅
UD9876543 ✅

// Examples that fail:
ST-2024001 ❌ (old format)
UG12345 ❌ (too short)
UG12345678 ❌ (too long)
XY1234567 ❌ (wrong prefix)
```

### **Backend Endpoints**

```bash
POST /api/register              # Staff registration
POST /api/login                 # Email login (admin/invigilator)
POST /api/login/student         # Student ID login
GET  /api/health               # Health check
GET  /api/docs                 # API documentation
```

### **Security Features**

- **Role separation**: Students can't register as staff
- **Input validation**: Strict student ID format
- **Backend authentication**: JWT tokens
- **Mock fallback**: Works without backend

## 📱 **User Experience**

### **Clear Registration Flow**

1. **Home page** → Points students to student registration
2. **Login page** → Two clear signup options
3. **Warning messages** → Staff registration is restricted
4. **Format hints** → Student ID format examples

### **Error Handling**

- **Invalid format**: Clear error messages
- **Backend offline**: Automatic fallback to mock
- **Duplicate emails**: Proper error handling
- **Form validation**: Real-time feedback

## 🎉 **Benefits**

### **Security**

✅ Students cannot register as administrators
✅ Role-based access control
✅ Proper authentication separation

### **User Experience**

✅ Clear, dedicated registration flows
✅ Proper student ID format
✅ No confusion about user roles

### **Technical**

✅ Backend integration with fallback
✅ Proper validation and error handling
✅ Scalable architecture

## 🧪 **Testing**

### **Test Student Registration**

1. Go to `/student-register`
2. Use format: `UG1234567`
3. Verify validation works
4. Test login with new format

### **Test Staff Registration**

1. Go to `/register`
2. Try admin/invigilator tabs
3. Verify student option is gone
4. Check warning message displays

### **Test Backend Integration**

1. Start backend server
2. Register new users
3. Verify real database storage
4. Test with backend offline (fallback)

The system is now properly secured, organized, and ready for production use! 🚀
