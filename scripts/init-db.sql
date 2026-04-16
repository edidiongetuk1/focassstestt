-- FOCOSA Database Schema
-- Run this SQL to initialize the database

CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    full_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    matric_number TEXT,
    department TEXT,
    level TEXT,
    role TEXT NOT NULL DEFAULT 'student',
    is_verified INTEGER NOT NULL DEFAULT 0,
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS departments (
    id SERIAL PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    code TEXT UNIQUE NOT NULL,
    hod TEXT,
    description TEXT,
    student_count INTEGER DEFAULT 0,
    course_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS lecturers (
    id SERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT,
    department TEXT,
    position TEXT,
    office TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS events (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    date TEXT,
    location TEXT,
    status TEXT NOT NULL DEFAULT 'upcoming',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS announcements (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    type TEXT NOT NULL DEFAULT 'General',
    is_active INTEGER NOT NULL DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS resources (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    department TEXT,
    level TEXT,
    url TEXT,
    downloads INTEGER DEFAULT 0,
    uploaded_by INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS verification_requests (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    matric_number TEXT NOT NULL,
    department TEXT,
    level TEXT,
    id_card_url TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    admin_note TEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP
);

CREATE TABLE IF NOT EXISTS listings (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    category TEXT,
    contact TEXT,
    seller_id INTEGER REFERENCES users(id),
    seller_name TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed default admin if no users exist
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM users) THEN
        INSERT INTO users (full_name, email, password, role, is_verified)
        VALUES (
            'FOCOSA Admin',
            'admin@focosa.edu.ng',
            'admin_hashed_password_change_this',
            'admin',
            1
        );
        
        INSERT INTO departments (name, code, hod, student_count, course_count) VALUES
            ('Computer Science', 'CSC', 'Prof. Adeyemi', 420, 38),
            ('Software Engineering', 'SEN', 'Dr. Okafor', 280, 32),
            ('Cybersecurity', 'CYB', 'Dr. Ibrahim', 195, 28),
            ('Information Technology', 'IFT', 'Prof. Uche', 352, 35);
            
        INSERT INTO lecturers (name, email, department, position, office) VALUES
            ('Dr. Nkechi Okafor', 'nkechi@focosa.edu.ng', 'Computer Science', 'Senior Lecturer', 'Block A, Room 102'),
            ('Prof. Emeka Nwosu', 'emeka@focosa.edu.ng', 'Computer Science', 'Professor', 'Block A, Room 201'),
            ('Dr. Bola Adeyemi', 'bola@focosa.edu.ng', 'Information Technology', 'Lecturer I', 'Block B, Room 105'),
            ('Mr. Usman Garba', 'usman@focosa.edu.ng', 'Cybersecurity', 'Assistant Lecturer', 'Block C, Room 301'),
            ('Dr. Amaka Igwe', 'amaka@focosa.edu.ng', 'Software Engineering', 'Senior Lecturer', 'Block D, Room 210');
            
        INSERT INTO announcements (title, content, type, is_active) VALUES
            ('Registration for 2025/2026 Session Now Open', 'Registration is now open for all students.', 'Important', 1),
            ('Faculty Week Celebration Kicks Off March 1st', 'Join us for Faculty Week 2026!', 'Event', 1),
            ('New Academic Resources Uploaded for 300L', 'Check the resources section for new materials.', 'Resources', 1);
            
        INSERT INTO events (title, description, date, location, status) VALUES
            ('FOCOSA Tech Summit 2026', 'Annual tech summit for computing students.', '2026-03-15', 'Faculty Auditorium', 'upcoming'),
            ('Hackathon: Build for Impact', '48-hour hackathon competition.', '2026-04-05', 'CS Lab Complex', 'upcoming'),
            ('Faculty Career Fair', 'Connect with top tech companies.', '2026-04-20', 'Main Hall', 'upcoming');
    END IF;
END $$;
