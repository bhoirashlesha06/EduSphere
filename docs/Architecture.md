# EduSphere AI System Architecture

## High-Level Architecture

                +----------------------+
                |      Student App     |
                +----------------------+
                          |
                          |
                +----------------------+
                |      Parent App      |
                +----------------------+
                          |
                          |
                +----------------------+
                |      Faculty App     |
                +----------------------+
                          |
                          |
                +----------------------+
                |      Admin Panel     |
                +----------------------+
                          |
                          |
                   HTTPS Requests
                          |
                          ▼
                +----------------------+
                |     Backend API      |
                | (Node.js + Express)  |
                +----------------------+
                          |
        -----------------------------------------
        |                 |                     |
        ▼                 ▼                     ▼
+---------------+ +----------------+ +------------------+
| PostgreSQL DB | | AI Service     | | n8n Automation   |
|               | | (Python)       | |                  |
+---------------+ +----------------+ +------------------+
        |                 |                     |
        |                 |                     |
        ▼                 ▼                     ▼
 Student Data     AI Recommendations     Emails
 Attendance        Study Planner          Notifications
 Marks             Parent Summary         Automation