import { useContext, useState } from 'react'
import './App.css'
import { useNavigate } from 'react-router-dom';


function App() {
  console.log({...JSON.parse(localStorage.user)})
  const user = {...JSON.parse(localStorage.user)};
  const navigate = useNavigate();
  const handleClick = ()=>{
    navigate('/users');
  }
  return (
    
    <div style={{marginTop:'8vh'}}>
      <button onClick={handleClick}></button>
      <p>Code: {user.clinicCode}</p>
      <p>ID: {user.clinicId}</p>
      <p>Clinic Name: {user.clinicName}</p>
      <p>email: {user.email}</p>
      <p>id: {user.id}</p>
      <p>name: {user.name}</p>
      <p>role: {user.role}</p>
    </div>
  )
}

export default App
