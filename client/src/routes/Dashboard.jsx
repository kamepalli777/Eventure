import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function Dashboard(){
  const token = localStorage.getItem('token')
  const [events,setEvents]=useState([])
  const [form,setForm]=useState({ title:'', description:'', categories:'Weddings', location:'', date:'', price:100, images:'' })
  const auth = { headers:{ Authorization:`Bearer ${token}` }}
  const [uploading,setUploading]=useState(false)

  async function load(){
    const {data}=await axios.get('/api/events')
    const mine = data.filter(e=>e.organizer && e.organizer._id)
    setEvents(mine)
  }
  useEffect(()=>{ load() },[])

  async function submit(e){
    e.preventDefault()
    const payload = { ...form, categories:[form.categories], images: form.images? form.images.split(',').map(s=>s.trim()):[] }
    await axios.post('/api/events', payload, auth)
    setForm({ title:'', description:'', categories:'Weddings', location:'', date:'', price:100, images:'' })
    await load()
  }

  async function handleUpload(e){
    const file = e.target.files?.[0]
    if(!file) return
    setUploading(true)
    try{
      const fd = new FormData()
      fd.append('file', file)
      const {data} = await axios.post('/api/uploads/images', fd, { headers:{ ...auth.headers, 'Content-Type':'multipart/form-data' } })
      setForm(prev=> ({ ...prev, images: prev.images? `${prev.images},${data.url}` : data.url }))
    }finally{
      setUploading(false)
    }
  }

  return (
    <div className="grid" style={{gridTemplateColumns:'1fr 1fr'}}>
      <form className="card" onSubmit={submit}>
        <h3>Add New Event</h3>
        <input placeholder="Title" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
        <select value={form.categories} onChange={e=>setForm({...form,categories:e.target.value})}>
          <option>Weddings</option>
          <option>Corporate</option>
          <option>Birthdays</option>
          <option>Concerts</option>
        </select>
        <input placeholder="Location" value={form.location} onChange={e=>setForm({...form,location:e.target.value})} />
        <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
        <input type="number" value={form.price} onChange={e=>setForm({...form,price:Number(e.target.value)})} />
        <input placeholder="Image URLs (comma separated)" value={form.images} onChange={e=>setForm({...form,images:e.target.value})} />
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <input type="file" onChange={handleUpload} />
          {uploading && <span>Uploading...</span>}
        </div>
        <button type="submit">Save</button>
      </form>

      <div>
        <h3>Your Recent Events</h3>
        <div className="grid">
          {events.map(evt=> (
            <div className="card" key={evt._id}>
              <img className="img" src={evt.images?.[0] || 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=1600&auto=format&fit=crop'} alt="cover"/>
              <div style={{display:'flex',justifyContent:'space-between'}}>
                <h4>{evt.title}</h4>
                <div className="pill">{evt.status}</div>
              </div>
              <div>⭐ {Number(evt.ratingAvg||0).toFixed(1)} | ${evt.price}</div>
              <div style={{display:'flex',gap:6,marginTop:6,flexWrap:'wrap'}}>
                {(evt.images||[]).map((u,i)=> <img key={i} src={u} alt="" style={{width:36,height:36,objectFit:'cover',borderRadius:6,opacity:.9}}/>) }
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


