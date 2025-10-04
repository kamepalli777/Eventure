import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

export default function Home(){
  const [events,setEvents]=useState([])
  const [recs,setRecs]=useState([])
  const [q,setQ]=useState('')
  const [category,setCategory]=useState('')
  const [minPrice,setMinPrice]=useState('')
  const [maxPrice,setMaxPrice]=useState('')
  const [from,setFrom]=useState('')
  const [to,setTo]=useState('')

  useEffect(()=>{ fetchEvents() },[])
  useEffect(()=>{ fetchRecs() },[])

  async function fetchEvents(){
    const {data}=await axios.get('/api/events',{ params:{ q, category, minPrice, maxPrice, from, to } })
    setEvents(data)
  }
  async function fetchRecs(){
    const token = localStorage.getItem('token')
    const {data} = await axios.get('/api/recommendations', token? { headers:{ Authorization:`Bearer ${token}` } } : {})
    setRecs(data)
  }

  return (
    <div>
      <div className="hero card">
        <img src="https://images.unsplash.com/photo-1472653431158-6364773b2a56?q=80&w=1600&auto=format&fit=crop" alt="hero"/>
        <div className="quote">“Turning Moments into Memories” — Your Event, Your Story</div>
      </div>
      <div className="filters">
        <input className="pill" placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} />
        <select className="pill" value={category} onChange={e=>setCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option>Weddings</option>
          <option>Corporate</option>
          <option>Birthdays</option>
          <option>Concerts</option>
        </select>
        <input className="pill" type="number" placeholder="Min Price" value={minPrice} onChange={e=>setMinPrice(e.target.value)} />
        <input className="pill" type="number" placeholder="Max Price" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} />
        <button onClick={fetchEvents}>Filter</button>
      </div>

      {recs.length>0 && (
        <>
          <h3 style={{margin:'8px 0'}}>Recommended for you</h3>
          <div className="grid" style={{marginBottom:16}}>
            {recs.map(evt=> (
              <div className="card" key={evt._id}>
                <img className="img" src={evt.images?.[0] || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1600&auto=format&fit=crop'} alt="cover"/>
                <h3>{evt.title}</h3>
                <div style={{opacity:.8}}>{evt.description?.slice(0,80)}...</div>
                <div style={{display:'flex',justifyContent:'space-between',marginTop:8}}>
                  <div>⭐ {Number(evt.ratingAvg||0).toFixed(1)}</div>
                  <div className="pill">${evt.price}</div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="grid">
        {events.map(evt=> (
          <div className="card" key={evt._id}>
            <img className="img" src={evt.images?.[0] || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1600&auto=format&fit=crop'} alt="cover"/>
            <h3>{evt.title}</h3>
            <div style={{opacity:.8}}>{evt.description?.slice(0,80)}...</div>
            <div style={{display:'flex',justifyContent:'space-between',marginTop:8}}>
              <div>By {evt.organizer?.name || 'Organizer'}</div>
              <div>⭐ {Number(evt.ratingAvg||0).toFixed(1)}</div>
            </div>
            <div style={{display:'flex',gap:10,marginTop:10}}>
              <Link to={`/event/${evt._id}`}><button>View Details</button></Link>
              <div className="pill">${evt.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


