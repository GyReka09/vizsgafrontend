
import './App.css';
import {useState, useEffect} from 'react';
import httpClient from './axios';
import Event from './Event';
import SelectCategory from './SelectCategory';

function App() {
  const [events, setEvents] = useState([]);
const [loading, setLoading] = useState(false);
const [categories, setCategories] = useState([]);

const ujraToltes =async ()=>{
try {
    const {data} = await httpClient.get('/events');
    console.log(events);
    setEvents(data);
  } catch (error) {
  }
}
useEffect(()=>{
const fetchData = async()=>{
  setLoading(true);
  try {
    const {data} = await httpClient.get('/events');
    console.log(events);
    setEvents(data);
  } catch (error) {
  }
  try {
    const {data} = await httpClient.get('/categories');
    setCategories(data);
  } catch (error) {
    
  }finally{
    setLoading(false);
  }
}
fetchData();
}, []);
if(loading){
  return(
    <h1>Loading ...</h1>
  )
}
  return (<>
   <h2>Események neked</h2>
    <h3>Válassz típust!</h3>
    <SelectCategory categories={categories} setEvents={setEvents} ujraToltes={ujraToltes}/>
    <div className="App">
      <Event events={events} ujraToltes={ujraToltes}/>
      
    </div>
    </>
  );
}

export default App;
