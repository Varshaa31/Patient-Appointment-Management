import React from 'react';

const Dashboard = ({
  user,
  appointments,
  specialists,
  onChange,
  onAddAppointment,
  onDeleteAppointment, 
  form,
  setForm,
  setPage,
  page,
}) => {
  const specialties = [...new Set(specialists.map((doc) => doc.specialty))];

  const handleOpenAddForm = () => {
    setForm({
      patient_id: '',
      patient_name: '',
      doctor_type: '',
      specialty: '',
      doctor_name: '',
      reason: '',
      appointment_date: '',
      appointment_time: ''
    });
    setPage('add');
  };

  const handleSubmit = () => {
    if (
      !form.patient_id ||
      !form.patient_name ||
      !form.doctor_type ||
      (form.doctor_type === 'Specialist' && (!form.specialty || !form.doctor_name)) ||
      !form.reason ||
      !form.appointment_date ||
      !form.appointment_time

    ) {
      alert('Please fill all required fields.');
      return;
    }
    onAddAppointment();
  };

  return (
    <div className="dashboard">
      <div className="sidebar">
  <div className="sidebar-header">
    <h2>Welcome</h2>
    <h3>{user.name}</h3>
    <p>ID: {user.emp_id}</p>
  </div>
  <button className="logout-button" onClick={() => setPage('login')}>Logout</button>
</div>


      <div className="main">
        <h2>Appointments</h2>
        <button onClick={handleOpenAddForm}>Add Appointment</button>
        <ul>
          {appointments.map((a) => (
            <li key={a.id}>
              {a.patient_name} - {a.doctor_name || a.doctor_type} ({a.reason}) on {a.appointment_date} at {a.appointment_time}
              <button id="delete"
        
        onClick={() => onDeleteAppointment(a.id)}

      >
        Delete
      </button>
            </li>
          ))}
        </ul>
      </div>

      {page === 'add' && (
        <div className="form-popup">
          <h3>Add Appointment</h3>
          <input
            name="patient_id"
            placeholder="Patient ID"
            onChange={onChange}
            value={form.patient_id}
          />
          <input
            name="patient_name"
            placeholder="Patient Name"
            onChange={onChange}
            value={form.patient_name}
          />

          <select name="doctor_type" onChange={onChange} value={form.doctor_type}>
            <option value="">Select Doctor Type</option>
            <option value="Casualty">Casualty</option>
            <option value="Specialist">Specialist</option>
          </select>

          {form.doctor_type === 'Specialist' && (
            <>
              <select name="specialty" onChange={onChange} value={form.specialty}>
                <option value="">Select Specialty</option>
                {specialties.map((spec, idx) => (
                  <option key={idx} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>

              <select name="doctor_name" onChange={onChange} value={form.doctor_name}>
                <option value="">Select Doctor</option>
                {specialists
                  .filter((doc) => doc.specialty === form.specialty)
                  .map((doc) => (
                    <option key={doc.id} value={doc.name}>
                      {doc.name} ({doc.specialty})
                    </option>
                  ))}
              </select>
            </>
          )}

          <input
            name="reason"
            placeholder="Reason"
            onChange={onChange}
            value={form.reason}
          />
          <input
            name="appointment_date"
            type="date"
            onChange={onChange}
            value={form.appointment_date}
          />
          <input
            name="appointment_time"
            type="time"
            onChange={onChange}
            value={form.appointment_time}
          />

          <button onClick={handleSubmit}>Submit</button>
          <button onClick={() => setPage('dashboard')}>Cancel</button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
