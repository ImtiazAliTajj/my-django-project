# 🤖 AI Number Predictor
==================

Project by Tajj Creatives

![Python](https://img.shields.io/badge/Python-3.11-blue?logo=python&logoColor=white)
![Django](https://img.shields.io/badge/Django-4.3-green?logo=django&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-Repository-black?logo=github&logoColor=white)

---

## 📖 Table of Contents
1. [Overview](#overview)
2. [Features](#features)
3. [AI/ML Algorithms Used](#aiml-algorithms-used)
4. [Tech Stack](#tech-stack)
5. [Installation](#installation)
6. [Usage](#usage)
7. [Sample Prediction](#sample-prediction)
8. [Google Sheets Integration](#google-sheets-integration)
9. [Contact](#contact)

---

## Overview
The AI Number Predictor is a web application that predicts a value based on the number you enter.  
This project demonstrates basic AI/ML integration using Python and Django.

---

## Features
- 🧠 Predicts values using AI/ML algorithms  
- 💻 User-friendly web interface  
- 📥 Downloadable project ZIP after submitting name & email  
- ✉️ Sends a thank-you email to users upon download  
- 🗂 Stores download info (name, email, timestamp) in Google Sheets

---

## AI/ML Algorithms Used
- Linear Regression – predicts numbers using linear relationships  
- Decision Tree Regressor – splits data into branches for accurate predictions  
- Random Forest Regressor – ensemble of trees for better accuracy  
- Neural Network (Optional) – simple feed-forward network for non-linear patterns  

> Libraries: scikit-learn, TensorFlow/Keras, numpy, pandas

---

## Tech Stack
- Backend: Python, Django  
- Frontend: HTML, CSS, JavaScript  
- Email: SMTP (configured in Django settings)  
- Data Storage: Google Sheets (for tracking downloads)

---

## Installation
```bash
git clone https://github.com/yourusername/ai-number-predictor.git
cd ai-number-predictor
python -m venv venv
# Linux/Mac
source venv/bin/activate
# Windows
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
