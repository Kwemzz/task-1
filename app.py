from flask import Flask, request, jsonify, render_template
import pickle

app = Flask(__name__)

with open("model.pkl", "rb") as file:
    model = pickle.load(file)

@app.route('/home')
def home():
    return render_template("index.html", prediction_text="")

@app.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    hours = float(data["hours"])
    attendance = float(data["att"])
    access = int(data["access"])
    sleep = float(data["sleep"])
    score = float(data["score"])
    teacher = int(data["teacher"])

    prediction = model.predict([[hours,
                                 attendance,
                                 access,
                                 sleep,
                                 score,
                                 teacher]])

    return jsonify({
        "prediction": round(float(prediction[0]),2)
    })

if __name__ == '__main__':
    app.run(debug=True)