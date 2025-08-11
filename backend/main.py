from flask import request, jsonify
from config import app, mysql
from models import (
    register_user, login_user, add_appointment, get_appointments,
    update_appointment, delete_appointment, get_specialist_doctors
)

@app.route('/api/register', methods=['POST'])
def api_register():
    data = request.get_json()
    register_user(data['emp_id'], data['name'], data['email'], data['password'])
    return jsonify({'message': 'User registered successfully'})

@app.route('/api/login', methods=['POST'])
def api_login():
    data = request.get_json()
    user = login_user(data['email'], data['password'])
    if user:
        return jsonify(user)
    return jsonify({'message': 'Invalid credentials'}), 401

@app.route('/api/appointments', methods=['POST'])
def api_add_appointment():
    data = request.get_json()
    add_appointment(data)
    return jsonify({'message': 'Appointment added'})

@app.route('/api/appointments', methods=['GET'])
def api_get_appointments():
    return jsonify(get_appointments())

@app.route('/api/appointments/<int:id>', methods=['PUT'])
def api_update_appointment(id):
    data = request.get_json()
    update_appointment(id, data)
    return jsonify({'message': 'Appointment updated'})

@app.route('/api/appointments/<int:id>', methods=['DELETE'])
def api_delete_appointment(id):
    delete_appointment(id)
    return jsonify({'message': 'Appointment deleted'})

@app.route('/api/specialists', methods=['GET'])
def api_get_specialists():
    return jsonify(get_specialist_doctors())

if __name__ == '__main__':
    app.run(debug=True)
