import React from 'react';

const AuthForm = ({ form, onChange, onSubmit, togglePage, isLogin }) => (
  <div className="image-container">
  <div className="form-container">
    <h1>Arm Hospital</h1>
    <h2>{isLogin ? 'Login' : 'Register'}</h2>
    {!isLogin && <input name="emp_id" placeholder="Employee ID" onChange={onChange} />}
    <input name="name" placeholder="Name" onChange={onChange} />
    <input name="email" placeholder="Email" onChange={onChange} />
    <input name="password" type="password" placeholder="Password" onChange={onChange} />
    <button onClick={onSubmit}>{isLogin ? 'Login' : 'Register'}</button>
    <p onClick={togglePage}>
      {isLogin
        ? <>No account? <span className="blue-text">Register</span></>
        : <>Have an account? <span className="blue-text">Login</span></>
       }
    </p>

  </div>
  </div>
);

export default AuthForm;
