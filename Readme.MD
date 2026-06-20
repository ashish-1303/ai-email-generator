# AI Email Generator : 

An AI-powered Email Generator web application built using the MERN stack and Google Gemini AI. Users can generate professional emails by providing a purpose, selecting a tone, and choosing the desired email length. Generated emails are stored and can be viewed, copied or deleted later.

## Features : 

- User Authentication (Register & Login)
- Generate emails using Google Gemini AI
- Choose email tone:
  - Professional
  - Formal
  - Informal
  - Casual
- Choose email length:
  - Short
  - Medium
  - Long
- Form validation using Zod
- View previously generated emails
- View complete email details
- Copy generated email content to clipboard
- Delete generated emails
- Responsive UI built with Tailwind CSS
- Secure backend APIs with JWT Authentication
- MongoDB database integration

---

## Tech Stack : 

### Frontend

- React.js
- TypeScript
- Tailwind CSS
- Axios
- Zod

### Backend

- Node.js
- Express.js
- TypeScript
- JWT Authentication

### Database

- MongoDB

### AI Integration

- Google Gemini API

---

## Workflow

1. User registers or logs in.
2. User enters the purpose of the email.
3. User selects the desired tone and length.
4. Frontend validates the input using Zod.
5. Request is sent to the backend API.
6. Backend sends a prompt to Google Gemini AI.
7. Gemini generates the email content.
8. Generated email is stored in MongoDB.
9. Email is displayed to the user.
10. User can view, copy or delete generated emails.

---

### Installation : 

# Clone the Repository

git clone https://github.com/your-username/ai-email-generator.git
cd ai-email-generator

---

### Backend Setup

cd backend
npm install
npm run dev

Backend runs on : http://localhost:5000
---

### Frontend Setup

cd frontend
npm install
npm run dev

Frontend runs on : http://localhost:5173
---


## API Endpoints

### Authentication

POST /api/auth/register
POST /api/auth/login

### Emails

GET    /api/emails
GET    /api/emails/:id
POST   /api/emails/generate
DELETE /api/emails/:id

---

## Screens

- Login Page
- Register Page
- Dashboard
- Generate Email Page
- Email Details Page

---

## Future Enhancements

- Email Templates
- Download Email as PDF
- Dark Mode
- Email Sharing Feature

---

## Author

Aashish Mehbubani

GitHub: https://github.com/ashish-1303
LinkedIn: https://www.linkedin.com/in/aashish-mehbubani
