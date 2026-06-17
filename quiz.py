from flask import Flask, jsonify, request
import pandas as pd
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load CSV data
try:
    data = pd.read_csv("clean_general_aptitude_dataset.csv")
    print("Columns:", data.columns.to_list())
    questions = data.to_dict(orient="records")
except Exception as e:
    print("Error loading CSV:", e)
    questions = []

@app.route("/questions", methods=["GET"])
def get_questions():
    output = [
        {
            "id": int(q["Id"]),
            "question": q["question"],
            "options": [q["option1"], q["option2"], q["option3"], q["option4"]]
        }
        for q in questions
    ]
    return jsonify(output)

@app.route("/answer", methods=["POST"])
def submit_answers():
    user_answers = request.json
    score = sum(
        1 for q in questions
        if str(q["Id"]) in user_answers and user_answers[str(q["Id"])] == str(q["answer"])
    )
    return jsonify({"score": score, "total": len(user_answers)})

if __name__ == "__main__":
    app.run(debug=True)