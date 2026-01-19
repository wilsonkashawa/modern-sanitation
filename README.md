# Modern Sanitation Services Website

A full-featured web application for Modern Sanitation Services, providing online service applications, payments, and administrative management.

## Features

### Public Pages
- **Home Page**: Hero section with company overview and call-to-action
- **About Us**: Company information, vision, mission, and core values
- **Services**: Comprehensive list of all sanitation services offered
- **Contact**: Contact form and company contact information

### Customer Portal (Coming Soon)
- Service application form with validation
- Online payment integration
- Application tracking dashboard
- Payment history

### Admin Portal (Coming Soon)
- Service configuration (CRUD operations)
- Application management and approval
- Reports and statistics with charts
- User management

## Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **UI Library**: shadcn/ui components
- **Styling**: Tailwind CSS v4
- **Routing**: React Router v7
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts

### Backend
- **Framework**: Django 4.2.7
- **API**: Django REST Framework 3.14.0
- **Database**: SQLite (development) / PostgreSQL (production)
- **CORS**: django-cors-headers

## Project Structure

```
modern-sanitation/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── layout/
│   │   │       ├── Layout.jsx
│   │   │       ├── Navbar.jsx
│   │   │       └── Footer.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Services.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── ApplyService.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── admin/
│   │   │       ├── AdminServices.jsx
│   │   │       ├── AdminApplications.jsx
│   │   │       └── AdminReports.jsx
│   │   ├── lib/
│   │   │   └── utils.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── jsconfig.json
│   └── package.json
├── backend/
│   ├── sanitation/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   ├── services/
│   │   ├── models.py
│   │   ├── views.py
│   │   ├── serializers.py
│   │   └── urls.py
│   ├── manage.py
│   └── requirements.txt
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js v18 or higher
- Python 3.10 or higher
- npm or yarn

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Initialize shadcn/ui (first time only):
   ```bash
   npx shadcn@latest init -y -d
   ```

4. Add shadcn components (first time only):
   ```bash
   npx shadcn@latest add button card input label textarea select dialog dropdown-menu navigation-menu accordion badge separator tabs table form checkbox radio-group calendar
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:3000`

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - Windows: `venv\Scripts\activate`
   - Mac/Linux: `source venv/bin/activate`

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Run migrations:
   ```bash
   python manage.py migrate
   ```

6. Create a superuser (for admin access):
   ```bash
   python manage.py createsuperuser
   ```

7. Start the development server:
   ```bash
   python manage.py runserver
   ```

The backend will be available at `http://localhost:8000`

## Brand Colors

- Primary Blue: `#0099CC`
- Secondary Cyan: `#00BCD4`
- Accent Green: `#4CAF50`
- Neutral Gray: `#F5F5F5`

## Contact Information

- **Email**: modernsanitationservices@gmail.com
- **Phone**: 
  - +265 (0) 884 226 573
  - +265 (0) 882 242 344
  - +265 (0) 993 960 977
  - +265 (0) 994 544 886
- **Address**: Area 4, Modern Sanitation Services, Off Chilambula Road, Royal Tiles Building, Plot # 4/330, Lilongwe

## Development Roadmap

### Phase 1: Public Pages ✅
- [x] Home page
- [x] About Us page
- [x] Services page
- [x] Contact page
- [x] Navigation and footer

### Phase 2: Customer Portal (In Progress)
- [ ] Service application form
- [ ] Payment integration (Stripe/PayPal)
- [ ] User authentication
- [ ] Application dashboard
- [ ] Payment history

### Phase 3: Admin Portal (Planned)
- [ ] Service CRUD operations
- [ ] Application management
- [ ] User management
- [ ] Reports and analytics
- [ ] Statistics dashboard

### Phase 4: Backend Enhancements (Planned)
- [ ] Extended models (Application, Payment, User)
- [ ] JWT authentication
- [ ] Email notifications
- [ ] File uploads
- [ ] API documentation

## License

Copyright © 2025 Modern Sanitation Services. All rights reserved.