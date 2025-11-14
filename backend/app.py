from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/calculate', methods=['POST'])
def calculate():
    data = request.get_json()
    expression = data.get('expression', '')
    if not expression:
        return jsonify({'error': 'Expression is required'}), 400
    try:
        # WARNING: Using eval() is a security risk if the input is not trusted.
        # For this simple calculator, we are assuming the input is safe.
        result = eval(expression)
        return jsonify({'result': result})
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5001)