CREATE DATABASE IF NOT EXISTS edusphere_db;
USE edusphere_db;

CREATE TABLE IF NOT EXISTS students (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  student_code VARCHAR(20) NOT NULL UNIQUE,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  phone VARCHAR(20) DEFAULT NULL,
  department VARCHAR(80) NOT NULL,
  course VARCHAR(100) NOT NULL,
  year_level TINYINT UNSIGNED NOT NULL,
  status ENUM('Active','Inactive','Graduated') NOT NULL DEFAULT 'Active',
  avatar_color VARCHAR(20) NOT NULL DEFAULT '#7667F8',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_year_level CHECK (year_level BETWEEN 1 AND 5)
);

INSERT IGNORE INTO students (student_code, full_name, email, phone, department, course, year_level, status, avatar_color) VALUES
('ES2026001','Aarav Kumar','aarav@example.com','9876543210','Computer Science','B.E. Computer Science',3,'Active','#7667F8'),
('ES2026002','Meera Nair','meera@example.com','9876543211','Information Technology','B.Tech Information Technology',2,'Active','#18A999'),
('ES2026003','Rohan Das','rohan@example.com','9876543212','Artificial Intelligence','B.E. AI & ML',4,'Inactive','#F29D49'),
('ES2026004','Ananya Iyer','ananya@example.com','9876543213','Computer Science','B.E. Computer Science',1,'Active','#E879A8'),
('ES2026005','Kabir Shah','kabir@example.com','9876543214','Electronics','B.E. ECE',3,'Graduated','#4C9BE8'),
('ES2026006','Diya Raj','diya@example.com','9876543215','Artificial Intelligence','B.E. AI & ML',2,'Active','#9B82E8');
