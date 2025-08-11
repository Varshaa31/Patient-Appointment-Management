import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import AuthForm from './component/Authform';
import Dashboard from './component/Dashboard';

function App() {
  const [page, setPage] = useState('login');
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({});
  const [appointments, setAppointments] = useState([]);
  const [specialists, setSpecialists] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async () => {
    await axios.post('http://localhost:5000/api/register', form);
    alert('Registered successfully');
    setPage('login');
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/login', form);
      setUser(res.data);
      setPage('dashboard');
    } catch {
      alert('Invalid credentials');
    }
  };

  const fetchAppointments = async () => {
    const res = await axios.get('http://localhost:5000/api/appointments');
    setAppointments(res.data);
  };

  const fetchSpecialists = async () => {
    const res = await axios.get('http://localhost:5000/api/specialists');
    setSpecialists(res.data);
  };
  const handleDeleteAppointment = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/api/appointments/${id}`);

    fetchAppointments(); // refresh list
    alert('Appointment deleted');
  } catch (error) {
    alert('Failed to delete appointment');
    console.error(error);
  }
};


  const handleAddAppointment = async () => {
    if (form.doctor_type === 'Casualty') {
      form.doctor_name = 'Casualty Doctor'; // or any default value
}
    await axios.post('http://localhost:5000/api/appointments', form);
    fetchAppointments();
    alert('Appointment added');
    setPage('dashboard');
  };

  useEffect(() => {
    if (page === 'dashboard') {
      fetchAppointments();
      fetchSpecialists();
    }
  }, [page]);

  if (page === 'login' || page === 'register') {
    return (
      <AuthForm
        form={form}
        onChange={handleChange}
        onSubmit={page === 'login' ? handleLogin : handleRegister}
        togglePage={() => setPage(page === 'login' ? 'register' : 'login')}
        isLogin={page === 'login'}
      />
    );
  }

  return (
  <Dashboard
  user={user}
  appointments={appointments}
  specialists={specialists}
  onChange={handleChange}
  onAddAppointment={handleAddAppointment}
  onDeleteAppointment={handleDeleteAppointment}  // <-- ADD THIS
  form={form}
  setForm={setForm}
  setPage={setPage}
  page={page}
/>

);

}

export default App;

