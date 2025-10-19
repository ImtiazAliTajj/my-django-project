AI Number Predictor
==================

Project by Tajj Creatives

---

Overview
--------
The AI Number Predictor is a simple web application that predicts a value based on the number you enter.
This project demonstrates basic AI/ML integration in a web app using Python and Django.

---

Features
--------
- Predicts values using a simple AI/ML logic.
- User-friendly web interface.
- Downloadable project zip after submitting name & email.
- Sends a thank-you email to users upon download.
- Stores download info (name, email, timestamp) in Google Sheets.

---

Tech Stack
----------
- Backend: Python, Django
- Frontend: HTML, CSS, JavaScript
- Email: SMTP (configured in Django settings)
- Data Storage: Google Sheets (for tracking downloads)

---

Installation
------------
1. Clone the repository:
   git clone https://github.com/yourusername/ai-number-predictor.git

2. Navigate to the project directory:
   cd ai-number-predictor

3. Create and activate a virtual environment:
   python -m venv venv
   source venv/bin/activate   # Linux/Mac
   venv\Scripts\activate      # Windows

4. Install required packages:
   pip install -r requirements.txt

5. Set up Django settings (email, allowed hosts, etc.).

6. Ensure you have a Google service account JSON file for Google Sheets integration.

7. Run migrations:
   python manage.py migrate

8. Start the server:
   python manage.py runserver

9. Open the browser at http://127.0.0.1:8000/

---

Usage
-----
1. Enter a number in the input box to get the predicted value.
2. To download the project:
   - Click "Download Project".
   - Fill in your Name and Email.
   - A progress bar will display.
   - After download, you will receive a thank-you email.

---

Google Sheets Integration
-------------------------
- Downloads (name, email, timestamp) are logged in a Google Sheet.
- Requires a service account JSON file.
- Set CREDS_FILE path in views.py.
- Make sure Google Sheets API and Drive API are enabled.

---

Contact
-------
- LinkedIn: https://pk.linkedin.com/in/imtiazalitajj
- Website: https://tajjcreatives.com

---

Keep learning, keep growing!
Tajj Creatives – Empowering you digitally
