import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const navigate = useNavigate()
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

  async function submit(e){
    e.preventDefault()
    const {data}=await axios.post('/api/auth/login',{email,password})
    localStorage.setItem('token', data.token)
    navigate('/dashboard')
  }

  return (
    <form className="card" onSubmit={submit} style={{maxWidth:420,margin:'0 auto'}}>
      <h2>Login</h2>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Login</button>
      <div style={{marginTop:12}}>
        {clientId ? <div id="googleBtn"></div> : <small>Set VITE_GOOGLE_CLIENT_ID to enable Google login.</small>}
      </div>
    </form>
  )
}
useEffect(()=>{
  if(clientId && window.google){
    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: async (resp) => {
        try{
          const {data} = await axios.post('/api/auth/google', { idToken: resp.credential })
          localStorage.setItem('token', data.token)
          navigate('/dashboard')
        }catch{
          alert('Google login failed')
        }
      }
    })
    window.google.accounts.id.renderButton(document.getElementById('googleBtn'), { theme: 'outline', size: 'large' })
  }
},[clientId])



