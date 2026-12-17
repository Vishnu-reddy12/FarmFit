FarmFit
=======

FarmFit is a React/Vite frontend with a Django crop-prediction and account API.
Registration details are stored in the Django SQLite database. Passwords are
stored using Django's password hashing, and login state uses Django sessions.

Start the Django backend from the project root in PowerShell:

    .\.venv\Scripts\python.exe backend\manage.py migrate
    .\.venv\Scripts\python.exe backend\manage.py runserver 8000

In another terminal, start the React frontend:

    npm run dev -- --port 5175 --strictPort

Open http://localhost:5175. The Vite development proxy forwards /api requests
to Django on port 8000. Use the registration page to create a database-backed
account; after logging in, the session is restored when the page is refreshed.

This configuration is for local development and college demonstrations. Do
not deploy it publicly without setting production secrets, DEBUG=False, HTTPS,
and production-appropriate host, cookie, and DJANGO_CSRF_TRUSTED_ORIGINS settings.
## 🌐 Live Demo

[![Launch FarmFit](https://img.shields.io/badge/Launch-FarmFit-green?style=for-the-badge)](https://farm-fit-gilt.vercel.app/)
