import React, { useState } from 'react';
import axios from 'axios';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../components/authContext';


function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate(); 
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    setError('');
    
    try {
      login({ email: username, password: password });
      navigate('/');
    } catch (err) {
      setError('Invalid username or password');
      console.error('Login Error:', err);
    }
  };

  return (
    <div className='d-flex justify-content-center align-items-center flex-column' style={{height:'100vh',width:"100%"}}>
        <div >
          <h2 className='text-dark'>Sign in to your account</h2>
        </div>

        <div >
          <form action={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="username" >
                Username
              </label>
              <div className="mt-2">
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  onChange={(e)=>{
                    setUsername(e.target.value)
                  }}
                />
              </div>
            </div>

            <div>
              <div>
                <label htmlFor="password" >
                  Password
                </label>
                
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  onChange={(e)=>{
                    setPassword(e.target.value)
                  }}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
              >
                Sign in
              </button>
            </div>
          </form>

          
        </div>
      </div>
  );
}

export default Login;
