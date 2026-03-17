import axios from 'axios';
import React, { useState } from 'react'

const AddUser = () => {
  const [name,setName] = useState();
  const [email,setEmail] = useState();
  const [role,setRole] = useState();
  const [phone,setPhone] = useState();
  const [password,setPassword] = useState();
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.token;
    try {
      const response = await axios.post('https://cmsback.sampaarsh.cloud/admin/users', {
        email: email,
        name: name,
        role: role,
        phone: phone,
        password: password,
      },{
    'Authorization': `Bearer ${token}`
  });
      if (!response.data.error) {
        const token = response.data.token;
        await localStorage.setItem('token', token);
        await localStorage.setItem("user", JSON.stringify(response.data.user));
        
        return { success: true };
      } else {
        return { success: false, message: response.data.message };
      }
    } catch (error) {
      return { 
        success: false, 
        message: error.response?.data?.message || 'Login failed' 
      };
    }
  };
  return (
    <form onSubmit={handleSubmit} style={{marginTop:"8vh"}}>
      <input type="text" placeholder='name' value={name} onChange={(e)=>{setName(e.target.value)}}/>
      <input type="email" placeholder='email' value={email} onChange={(e)=>{setEmail(e.target.value)}}/>
      <input type="text" placeholder='phone' value={phone} onChange={(e)=>{setPhone(e.target.value)}}/>
      <input type="text" placeholder='role' value={role} onChange={(e)=>{setRole(e.target.value)}}/>
      <input type="password" placeholder='password' value={password} onChange={(e)=>{setPassword(e.target.value)}}/>
      <button type='submit'>Add</button>
    </form>
  )
}

export default AddUser