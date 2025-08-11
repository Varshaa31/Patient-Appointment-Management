from werkzeug.security import generate_password_hash, check_password_hash
from config import mysql
import MySQLdb.cursors

def register_user(emp_id, name, email, password):
    cur = mysql.connection.cursor()
    hashed_pw = generate_password_hash(password)
    cur.execute("""
        INSERT INTO users (emp_id, name, email, password)
        VALUES (%s, %s, %s, %s)
    """, (emp_id, name, email, hashed_pw))
    mysql.connection.commit()
    cur.close()

def login_user(email_or_name, password):
    cur = mysql.connection.cursor()
    cur.execute("SELECT * FROM users WHERE email = %s OR name = %s", (email_or_name, email_or_name))
    user = cur.fetchone()
    cur.close()
    if user and check_password_hash(user[3], password):  
        return {'emp_id': user[0], 'name': user[1], 'email': user[2]}
    return None

def add_appointment(data):
    cur = mysql.connection.cursor()
    cur.execute("""
        INSERT INTO appointments (patient_id, patient_name, doctor_type, doctor_name, reason, appointment_date,appointment_time)
        VALUES (%s, %s, %s, %s, %s, %s,%s)
    """, (
        data['patient_id'], data['patient_name'], data['doctor_type'],
        data['doctor_name'], data['reason'], data['appointment_date'],data['appointment_time']
    ))
    mysql.connection.commit()
    cur.close()

def get_appointments():
    cur = mysql.connection.cursor(MySQLdb.cursors.DictCursor)
    cur.execute("SELECT * FROM appointments ORDER BY appointment_date, appointment_time ASC")
    results = cur.fetchall()
    cur.close()

    appointments = []
    for a in results:
        appointments.append({
            'id': a['id'],
            'patient_id': a['patient_id'],
            'patient_name': a['patient_name'],
            'doctor_type': a['doctor_type'],
            'doctor_name': a['doctor_name'],
            'reason': a['reason'],
            'appointment_date': a['appointment_date'].isoformat() if a['appointment_date'] else None,
            'appointment_time': str(a['appointment_time']) if a['appointment_time'] else None
        })
    return appointments

def update_appointment(id, data):
    cur = mysql.connection.cursor()
    cur.execute("""
        UPDATE appointments SET patient_id=%s, patient_name=%s,
        doctor_type=%s, doctor_name=%s, reason=%s, appointment_date=%s,appointment_time=%s
        WHERE id=%s
    """, (
        data['patient_id'], data['patient_name'], data['doctor_type'],
        data['doctor_name'], data['reason'], data['appointment_date'], data['appointment_time'],
        id
    ))
    mysql.connection.commit()
    cur.close()

def delete_appointment(id):
    cur = mysql.connection.cursor()
    cur.execute("DELETE FROM appointments WHERE id=%s", (id,))
    mysql.connection.commit()
    cur.close()

def get_specialist_doctors():
    cur = mysql.connection.cursor()
    cur.execute("SELECT * FROM specialist_doctors")
    results = cur.fetchall()
    cur.close()
    return [{'id': r[0], 'name': r[1], 'specialty': r[2]} for r in results]