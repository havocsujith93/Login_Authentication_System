Login Authentication System
A web-based Login Authentication System developed using Python Flask, SQLite, HTML, CSS, and JavaScript.
Project Overview
This project provides a simple and secure user authentication system. Users can register an account, log in using their credentials, access a dashboard, and log out securely.
Features

User Registration
User Login
Password Hashing
Input Validation
Session Management
Protected Dashboard
Logout Functionality
SQLite Database Integration

Technologies Used

Frontend: HTML, CSS, JavaScript
Backend: Python Flask
Database: SQLite
Security: Werkzeug Password Hashing

Project Structure
Login_Authentication_System/
│
├── app.py
├── requirements.txt
├── .gitignore
│
├── templates/
│   ├── login.html
│   ├── register.html
│   └── dashboard.html
│
└── static/
    ├── style.css
    └── script.js

Installation and Setup
1. Clone the Repository
git clone YOUR_REPOSITORY_URL

2. Open the Project Folder
cd Login_Authentication_System

3. Install Dependencies
python -m pip install -r requirements.txt

4. Run the Application
python app.py

5. Open in Browser
Visit:
http://127.0.0.1:5000

Database
SQLite is used to store registered user information. Passwords are stored as secure hashes instead of plain text.
Future Enhancements

Email Verification
Password Reset
User Profile Management
Role-Based Access Control

Author
Sujith
License
This project is created for educational purposes.
