from flask import Flask, request

app = Flask(__name__)

@app.route("/submit", methods=["POST"])
def submit():
    data = request.get_json()
    username = data.get("username")
    return f"Hello {username}, Flask backend received your form!"

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)

