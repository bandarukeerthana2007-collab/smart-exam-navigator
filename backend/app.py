from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image, ImageFilter
import pytesseract
import os
import re
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

app = Flask(__name__)
CORS(app)

# Update if Tesseract is installed somewhere else
pytesseract.pytesseract.tesseract_cmd = (
    r"C:\Program Files\Tesseract-OCR\tesseract.exe"
)

UPLOAD_FOLDER = "uploads"

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)


@app.route("/")
def home():
    return "Smart Exam Navigator Backend Running"


@app.route("/upload", methods=["POST"])
def upload():

    try:
        if "file" not in request.files:
            return jsonify({
                "error": "No file uploaded"
            }), 400

        file = request.files["file"]

        if file.filename == "":
            return jsonify({
                "error": "No file selected"
            }), 400

        filepath = os.path.join(
            UPLOAD_FOLDER,
            file.filename
        )

        file.save(filepath)

        # ------------------------
        # IMAGE PREPROCESSING
        # ------------------------
        image = Image.open(filepath)

        width, height = image.size
        image = image.resize(
            (width * 2, height * 2)
        )

        image = image.convert("L")

        image = image.point(
            lambda x: 0 if x < 150 else 255
        )

        image = image.filter(
            ImageFilter.SHARPEN
        )

        processed_path = os.path.join(
            UPLOAD_FOLDER,
            "processed.png"
        )

        image.save(processed_path)

        # ------------------------
        # OCR
        # ------------------------
        text = pytesseract.image_to_string(
            image,
            config="--oem 3 --psm 6"
        )

        print(text)

        # ------------------------
        # DATA EXTRACTION
        # ------------------------

        candidate = ""
        exam = ""
        date = ""
        reporting_time = ""
        exam_time = ""
        centre = ""

        # Candidate Name
        match = re.search(
            r'Candidate\s*Name[: ]*(.*)',
            text,
            re.IGNORECASE
        )

        if match:
            candidate = match.group(1).strip()

        # Exam Name
        match = re.search(
            r'RE-NEET\s*\d{4}',
            text,
            re.IGNORECASE
        )

        if match:
            exam = match.group().strip()

        # Date
        match = re.search(
            r'(\d{1,2}\s+\w+\s+\d{4})',
            text
        )

        if match:
            date = match.group().strip()

        # Reporting Time
        match = re.search(
            r'Reporting\s*Time\s*[:>]\s*(.*)',
            text,
            re.IGNORECASE
        )

        if match:
            reporting_time = match.group(1).strip()

        # Exam Time
        match = re.search(
            r'Exam\s*Time\s*[:>]\s*(.*)',
            text,
            re.IGNORECASE
        )

        if match:
            exam_time = match.group(1).strip()

        # Exam Centre
        match = re.search(
            r'Exam\s*Centre\s*[:>]\s*(.*)',
            text,
            re.IGNORECASE
        )

        if match:
            centre = match.group(1).strip()

        return jsonify({
            "candidate": candidate,
            "exam": exam,
            "date": date,
            "reporting_time": reporting_time,
            "exam_time": exam_time,
            "center": centre,
            "raw_text": text
        })

    except Exception as e:
        return jsonify({
            "error": str(e)
        }), 500


if __name__ == "__main__":
    app.run(
        debug=True,
        host="0.0.0.0",
        port=5000
    )