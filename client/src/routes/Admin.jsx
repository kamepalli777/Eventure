import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Admin(){
  const token = localStorage.getItem('token')
  const auth = { headers:{ Authorization:`Bearer ${token}` }}
  const [pending,setPending]=useState([])

  async function load(){
    const {data}=await axios.get('/api/admin/events/pending', auth)
    setPending(data)
  }
  useEffect(()=>{ load() },[])

  async function approve(id){ await axios.post(`/api/admin/events/${id}/approve`,{},auth); load() }
  async function reject(id){ await axios.post(`/api/admin/events/${id}/reject`,{},auth); load() }

  return (
    <div>
      <h2>Pending Events</h2>
      <div className="grid">
        {pending.map(evt=> (
          <div className="card" key={evt._id}>
            <img className="img" src={evt.images?.[0] || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1600&auto=format&fit=crop'} alt="cover"/>
            <h3>{evt.title}</h3>
            <div style={{display:'flex',gap:8}}>
              <button onClick={()=>approve(evt._id)}>Approve</button>
              <button onClick={()=>reject(evt._id)} style={{background:'crimson'}}>Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}




