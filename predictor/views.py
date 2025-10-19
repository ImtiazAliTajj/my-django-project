from django.http import JsonResponse, FileResponse
from django.core.mail import send_mail
from django.conf import settings
import os, json, datetime
import gspread
from oauth2client.service_account import ServiceAccountCredentials

# views.py
from django.shortcuts import render
from django.http import JsonResponse
import json

def home_view(request):
    if request.method == "POST" and request.headers.get("x-requested-with") == "XMLHttpRequest":
        try:
            data = json.loads(request.body)
            num = float(data.get("num", 0))
            result = num * 2  # Your AI logic here
            return JsonResponse({"result": result})
        except Exception as e:
            return JsonResponse({"result": "Invalid input"})
    return render(request, "index.html", {"result": None})

def about_view(request):
    return render(request, "about.html")



# Google Sheets setup
SCOPE = ["https://spreadsheets.google.com/feeds","https://www.googleapis.com/auth/drive"]
CREDS_FILE = os.path.join(settings.BASE_DIR, "number-predict-project-eae5322d64a2.json")
SHEET_NAME = "simple_ai_predictor_project"  # Your Google Sheet name

def register_download(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            name = data.get("name")
            email = data.get("email")

            # ----- Save to Google Sheet -----
            creds = ServiceAccountCredentials.from_json_keyfile_name(CREDS_FILE, SCOPE)
            client = gspread.authorize(creds)
            sheet = client.open(SHEET_NAME).sheet1
            timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            sheet.append_row([name, email, timestamp])

            # ----- Send email to user -----
            subject_user = "Thank you for downloading!"
            message_user = f"""Hello {name},

Thank you for downloading the AI Number Predictor project.

Keep learning, keep growing.

Tajj Creatives
Empowering you digitally
"""
            send_mail(subject_user, message_user, settings.DEFAULT_FROM_EMAIL, [email], fail_silently=False)

            # ----- Send email to admin -----
            subject_admin = f"Number Predictor Project Downloaded by {name}"
            message_admin = f"""Hello Tajj Creatives,

Your Number Predictor project has been downloaded by {name}.

User Details:
Name: {name}
Email: {email}
Downloaded At: {timestamp}

Best Regards,
Tajj Creatives Teams
"""
            send_mail(subject_admin, message_admin, settings.DEFAULT_FROM_EMAIL, [settings.DEFAULT_FROM_EMAIL], fail_silently=False)

            return JsonResponse({"status": "success"})

        except Exception as e:
            return JsonResponse({"status": "error", "message": str(e)})

    return JsonResponse({"status": "invalid request"})


# Serve ZIP file
def download_project(request):
    zip_path = os.path.join(settings.BASE_DIR, "predictor", "static", "downloads", "simple_number_predictor_ai_project.zip")
    if not os.path.exists(zip_path):
        return JsonResponse({"error": "File not found"}, status=404)
    return FileResponse(open(zip_path, 'rb'), as_attachment=True, filename="simple_number_predictor_ai_project.zip")
