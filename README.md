# Introduction to Python — Deployable Web Project

A complete, ready-to-deploy **Flask** web application serving the interactive **Introduction to Python** slide deck along with standalone runnable Python example scripts.

## Project Walkthrough

<video src="https://github.com/teja80138/python-intro-project/raw/refs/heads/main/walkthrough/python-intro-walkthrough.webm" controls width="100%">
  Your browser cannot play the embedded video. <a href="walkthrough/python-intro-walkthrough.webm">Open the walkthrough video.</a>
</video>

[Open or download the video](walkthrough/python-intro-walkthrough.webm) · [Walkthrough guide](WALKTHROUGH.md)

## Project Structure

```text
python_intro_project/
├── app.py                  # Flask server & routes
├── requirements.txt        # Python dependencies (Flask, Gunicorn)
├── Procfile                # Process file for Render / Railway / Heroku
├── Dockerfile              # Optional Docker container setup
├── .gitignore
├── templates/
│   └── index.html          # Interactive slide deck UI
└── examples/               # Standalone Python scripts from the slides
    ├── hello.py
    ├── variables.py
    ├── grade_checker.py
    ├── for_loop.py
    ├── while_loop.py
    └── functions_lists.py
```

## Run Locally

```bash
# 1. Create and activate a virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS / Linux:
source venv/bin/activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Run the app
python app.py
```

Open `http://localhost:5000` in your browser.

## Run with Gunicorn (Production)

```bash
gunicorn --bind 0.0.0.0:5000 app:app
```

## Run with Docker

```bash
docker build -t intro-to-python .
docker run -p 5000:5000 intro-to-python
```

## Deploy to Render / Railway

1. Push this folder to a GitHub repository.
2. Connect the repository on **Render** or **Railway**.
3. Set the Build Command to: `pip install -r requirements.txt`
4. Set the Start Command to: `gunicorn app:app`
