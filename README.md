# Dynamic Portfolio with AI Chatbot

A modern, dynamic portfolio website built with Django REST Framework (backend) and Next.js (frontend), featuring an AI-powered chatbot using Groq LLM.

## 🚀 Features

- **Dynamic Content Management**: All portfolio content is managed through Django admin and database
- **AI Chatbot**: Integrated Groq LLM-powered chatbot for interactive user experience
- **Terminal-Inspired UI**: Modern, tech-themed interface with terminal aesthetics
- **Responsive Design**: Mobile-first, responsive design for all devices
- **3D Background**: Interactive 3D terminal background animation
- **Contact Form**: Email functionality with Gmail SMTP integration
- **RESTful API**: Clean API endpoints for all data operations
- **Environment-Based Config**: Deployment-ready with environment variables

## 🛠️ Tech Stack

### Backend
- **Django REST Framework**: API backend
- **PostgreSQL**: Database
- **Groq API**: LLM integration for chatbot
- **Gmail SMTP**: Email functionality
- **Python**: Programming language

### Frontend
- **Next.js 14**: React framework with App Router
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Framer Motion**: Animations
- **React Icons**: Icon library

## 📋 Prerequisites

- Python 3.8+
- Node.js 18+
- PostgreSQL (or use a cloud database)
- Git

## 🔧 Installation & Setup

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd PORTFOLIO
```

### 2. Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file from example
copy .env.example .env  # Windows
cp .env.example .env    # macOS/Linux

# Update .env with your actual values:
# - Database credentials
# - Django secret key
# - Email credentials
# - Groq API key
```

### 3. Database Setup
```bash
# Run migrations
python manage.py makemigrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Populate dummy data (optional)
python manage.py populate_dummy_data
```

### 4. Frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

# Create .env.local file
echo "NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api" > .env.local
```

### 5. Run Development Servers

**Backend:**
```bash
cd backend
python manage.py runserver
```

**Frontend:**
```bash
cd frontend
npm run dev
```

Visit `http://localhost:3000` to see your portfolio!

## 🌐 Deployment

### Backend (Railway/Render)
1. Push code to GitHub
2. Create new project on Railway/Render
3. Connect your repository
4. Set environment variables:
   - `DJANGO_SECRET_KEY`
   - `DJANGO_DEBUG=False`
   - `DJANGO_ALLOWED_HOSTS=your-domain.com`
   - Database credentials
   - `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD`
   - `GROQ_API_KEY`
5. Deploy and run migrations

### Frontend (Vercel)
1. Connect repository to Vercel
2. Set environment variable:
   - `NEXT_PUBLIC_API_BASE_URL=https://your-backend-url/api`
3. Deploy

## 📁 Project Structure

```
PORTFOLIO/
├── backend/
│   ├── portfolio/              # Django project settings
│   ├── portfolio_api/          # Main API app
│   │   ├── models.py          # Database models
│   │   ├── views.py           # API views
│   │   ├── serializers.py     # Data serializers
│   │   ├── contact_api.py     # Contact form endpoint
│   │   ├── chat_grok_api.py   # AI chatbot endpoint
│   │   └── groq_client.py     # Groq LLM integration
│   ├── manage.py
│   └── .env                   # Environment variables (not in git)
├── frontend/
│   ├── src/
│   │   ├── app/              # Next.js app directory
│   │   ├── components/       # React components
│   │   └── lib/              # API utilities
│   ├── package.json
│   └── .env.local           # Frontend environment (not in git)
├── .gitignore               # Git ignore rules
└── README.md               # This file
```

## 🔑 Environment Variables

### Backend (.env)
```
DJANGO_SECRET_KEY=your-secret-key
DJANGO_DEBUG=False
DJANGO_ALLOWED_HOSTS=your-domain.com,localhost
DB_NAME=your-db-name
DB_USER=your-db-user
DB_PASSWORD=your-db-password
DB_HOST=your-db-host
DB_PORT=5432
EMAIL_HOST_USER=your-email@gmail.com
EMAIL_HOST_PASSWORD=your-app-password
CONTACT_EMAIL=contact@yourdomain.com
GROQ_API_KEY=your-groq-api-key
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_BASE_URL=https://your-backend-url/api
```

## 📧 Email Setup

1. Enable 2-factor authentication on Gmail
2. Generate an App Password
3. Use the app password in `EMAIL_HOST_PASSWORD`

## 🤖 AI Chatbot Setup

1. Get API key from [Groq](https://groq.com/)
2. Add `GROQ_API_KEY` to your environment variables
3. Customize prompts in `backend/portfolio_api/groq_client.py`

## 🎨 Customization

- **Content**: Update via Django admin at `/admin`
- **Styling**: Modify Tailwind classes in React components
- **AI Responses**: Customize prompts in `groq_client.py`
- **Contact Form**: Modify email template in `contact_api.py`

## 📝 API Endpoints

- `GET /api/projects/` - List all projects
- `GET /api/skills/` - List all skills
- `GET /api/experience/` - List all experience
- `GET /api/about/` - Get about information
- `POST /api/contact/` - Send contact email
- `POST /api/chat-grok/` - AI chatbot interaction

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🚨 Security Notes

- Never commit `.env` files
- Use environment variables for all sensitive data
- Keep API keys secure
- Use HTTPS in production
- Enable CORS only for your domains

## 📞 Support

For support or questions, please open an issue in this repository.