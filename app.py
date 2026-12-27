from flask import Flask, render_template, request, jsonify
import requests

app = Flask(__name__)

OLLAMA_URL = "http://localhost:11434/api/generate"

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():

    data = request.get_json()

    user_message = data.get("message", "").strip()

    if not user_message:
        return jsonify({"error": "Message cannot be empty"}), 400

    try:
        response = requests.post(
            OLLAMA_URL,
            json={
                "model": "qwen2.5:0.5b",
                "prompt": user_message,
                "stream": False
            },
            timeout=120
        )

        response.raise_for_status()

        ai_response = response.json()["response"]

        return jsonify({"reply": ai_response})

    except requests.RequestException:
        return jsonify({
            "error": "Could not connect to Ollama. Check whether it is running."
        }), 503


if __name__ == "__main__":
    app.run(debug=True)