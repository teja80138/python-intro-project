from flask import Flask, render_template, send_from_directory
import os

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

@app.route("/")
def home():
    """Serve the interactive Introduction to Python presentation."""
    return render_template("index.html")

@app.route("/health")
def health():
    """Health check endpoint for cloud deployment platforms."""
    return {"status": "ok", "app": "Introduction to Python"}, 200

@app.route("/examples/<path:filename>")
def download_example(filename):
    """Allow users to view/download the Python example scripts."""
    return send_from_directory(os.path.join(BASE_DIR, "examples"), filename)

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
