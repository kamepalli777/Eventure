import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Register(){
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [role,setRole]=useState('user')
  const navigate = useNavigate()

  async function submit(e){
    e.preventDefault()
    const {data}=await axios.post('/api/auth/register',{name,email,password,role})
    localStorage.setItem('token', data.token)
    if(role==='organizer') navigate('/dashboard'); else navigate('/')
  }

  return (
    <form className="card" onSubmit={submit} style={{maxWidth:520,margin:'0 auto'}}>
      <h2>Create Account</h2>
      <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <select value={role} onChange={e=>setRole(e.target.value)}>
        <option value="user">User</option>
        <option value="organizer">Organizer</option>
      </select>
      <button type="submit">Sign up</button>
    </form>
  )
}




