import React from 'react'
import httpClient from './axios'

function SelectCategory({categories, setEvents,ujraToltes}) {
const handleChange=async (event)=>{
    if(event.target.value== "null"){
        ujraToltes();
    }else{const {data} = await httpClient.get(`/events/${event.target.value}`);
setEvents(data);}

}

  return (
    <select onChange={(event)=>handleChange(event)}>
        <option value= "null"> Összes</option>
        {categories.map((category)=>(
            <option value={category.id}> {category.category_name}</option>
        ))}
    </select>
  )
}

export default SelectCategory
