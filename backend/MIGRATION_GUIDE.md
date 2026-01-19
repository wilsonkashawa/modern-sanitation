# Database Migration Guide

## After updating the models, you need to create and run migrations:

### Step 1: Create Migrations
```bash
cd backend
python manage.py makemigrations
```

This will create migration files for the new models:
- ServiceApplication
- Payment
- ContactMessage
- Updates to Service model

### Step 2: Review Migrations
Check the generated migration files in `services/migrations/` to ensure they're correct.

### Step 3: Run Migrations
```bash
python manage.py migrate
```

### Step 4: Create Sample Data (Optional)
You can create some sample services through the Django admin or shell:

```bash
python manage.py shell
```

Then in the Python shell:
```python
from services.models import Service

# Create sample services
Service.objects.create(
    name="Commercial Cleaning",
    description="Professional commercial cleaning services",
    category="cleaning",
    price=150.00,
    features=["Office cleaning", "Floor maintenance", "Window cleaning"]
)

Service.objects.create(
    name="Septic Tank Emptying",
    description="Professional septic tank and drainage services",
    category="drainage",
    price=200.00,
    features=["Septic tank", "Pit latrines", "Sewage systems"]
)

# Exit shell
exit()
```

### Step 5: Verify
Check that everything is working:
```bash
python manage.py runserver
```

Visit http://localhost:8000/admin to see the new models in the admin panel.

## Troubleshooting

If you encounter migration conflicts:
```bash
python manage.py migrate --fake-initial
```

To reset migrations (CAUTION: This will delete all data):
```bash
python manage.py migrate services zero
python manage.py makemigrations
python manage.py migrate
```