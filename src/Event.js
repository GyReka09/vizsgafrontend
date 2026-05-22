import React from 'react'
import {useState} from 'react';
import httpClient from './axios';
function Event( {events, ujraToltes}) {


    const handleClick= async(event) =>{
        console.log(event.target.id);
      await httpClient.put(`/events/${event.target.id}`);
      ujraToltes();

    }
    
  return (
    <>
    {events.map((eventt)=>(
<div id={eventt.id} className='card'>

<img src="../public/kepek/koncert.jpg" alt=""></img>
<h3>{eventt.event_name}</h3> <br/>
<p>{eventt.category_id.category_name}</p><br/>
<p>{eventt.description}</p><br/>
<p>Jelenleg {eventt.participants} fő jelezte, hogy részt vesz.</p><br/>
<button id= {1} onClick={(event)=>handleClick(event)}> Részt veszek</button>
</div>
    ))
    } 
    </>
  )
}

export default Event
