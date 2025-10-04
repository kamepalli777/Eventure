import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

export default function EventDetails(){
  const { id } = useParams()
  const [event,setEvent]=useState(null)
  const [date,setDate]=useState('')
  const [guests,setGuests]=useState(50)
  const [extras,setExtras]=useState('')
  const token = localStorage.getItem('token')

  useEffect(()=>{ (async()=>{
    const {data}=await axios.get(`/api/events/${id}`)
    setEvent(data)
  })() },[id])

  async function book(){
    if(!token) return alert('Login to book')
    await axios.post('/api/bookings', { eventId:id, date, guests, extras: extras? extras.split(',').map(s=>s.trim()):[] }, { headers:{ Authorization:`Bearer ${token}` } })
    alert('Booking confirmed! A confirmation email would be sent in production.')
  }

  if(!event) return <div>Loading...</div>
  return (
    <div className="card">
      <img className="img" src={event.images?.[0] || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1600&auto=format&fit=crop'} alt="cover"/>
      <h2>{event.title}</h2>
      <div style={{opacity:.9}}>{event.description}</div>
      <div style={{display:'flex',gap:10,marginTop:10,flexWrap:'wrap'}}>
        <div className="pill">Organizer: {event.organizer?.name}</div>
        <div className="pill">Price: ${event.price}</div>
        <div className="pill">Rating: ⭐ {Number(event.ratingAvg||0).toFixed(1)} ({event.ratingCount||0})</div>
      </div>
      <h3 style={{marginTop:16}}>Book this event</h3>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:10}}>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
        <input type="number" min={1} value={guests} onChange={e=>setGuests(Number(e.target.value))} />
        <input placeholder="Extras (comma separated)" value={extras} onChange={e=>setExtras(e.target.value)} />
        <button onClick={book}>Book Event</button>
      </div>
      <h3 style={{marginTop:16}}>Reviews</h3>
      {(event.reviews||[]).map(r=> (
        <div className="card" key={r._id} style={{marginTop:8}}>
          <div><b>{r.user?.name}</b> — ⭐ {r.rating}</div>
          <div>{r.comment}</div>
        </div>
      ))}
    </div>
  )
}




