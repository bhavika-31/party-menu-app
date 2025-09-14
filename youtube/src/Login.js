import React, { useState } from 'react'

function Login() {
    const[formData,setformData]=useState({
        password:'',
        email:'',
    });
    const[error,setError]=useState('');
    const handleChange=(e)=>{
        const{name,value}=e.target;
        setformData((prevData)=>{
            ...prevData,
            [name]:value,
        });
    };
    const submitform=(e)=>{
        e.preventDefault();
    }
  return (
    <div>
      <form onSubmit={submitform}>
        <h2>LOgin</h2>
        <div>
            <label> Enter Email </label>
                <input type='email' name="email" value={formData.email} onChange={handleChange} placeholder="Enter email"/>
          
        </div>
        <div>
            <label>Enter Password</label>
            <input type='password' name='password' value={formData.password} onChange={handleChange} placeholder="Enter Password"/>
        </div>
      </form>
    </div>
  )
}

export default Login
