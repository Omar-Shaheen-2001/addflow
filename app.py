from flask import Flask, jsonify, request, send_from_directory
import os
from flask_cors import CORS
from supabase import create_client, Client
from dotenv import load_dotenv

load_dotenv()

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(__name__)
CORS(app)

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

supabase: Client = None
if SUPABASE_URL and SUPABASE_KEY:
    try:
        supabase = create_client(SUPABASE_URL, SUPABASE_KEY)
        print(">>> Supabase connected successfully!")
    except Exception as e:
        print(f">>> Supabase connection error: {e}")
else:
    print(">>> WARNING: Supabase credentials missing. Please check your .env file.")

@app.route('/api/points', methods=['GET'])
def get_points():
    if not supabase:
        return jsonify({"error": "Supabase not configured"}), 500
    try:
        response = supabase.table("distribution_points").select("*").execute()
        return jsonify(response.data)
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/points', methods=['POST'])
def add_point():
    if not supabase:
        return jsonify({"error": "Supabase not configured"}), 500
    new_point = request.json
    try:
        response = supabase.table("distribution_points").insert(new_point).execute()
        return jsonify({"message": "Success", "point": response.data[0]}), 201
    except Exception as e:
        print(f"Error: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/')
def index():
    return send_from_directory(BASE_DIR, 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory(BASE_DIR, path)

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=8080)
