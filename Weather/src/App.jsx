import { useState ,useEffect} from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./weather.css"
import {Searchbar} from './Searchbar'
import {Weathercard} from './Weathercard'
function App() {
  const [city,setcity]= useState("London");
  const [cnt,setcnt]= useState(0);
  const [weather,setweather]=useState({});
const url=`https://api.weatherapi.com/v1/current.json?key=2e585c8d4f5342f5988102042252509&q=${city}`;

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
      
        setweather({
           city: data.location.name,
           region: data.location.region,
           country: data.location.country,
           temperature: data.current.temp_c,
           condition: data.current.condition.text,
           windspeed: data.current.wind_kph,
           image: data.current.condition.icon
        })
       
      })
      
  }, [cnt]);

function change(e){
     setcity(e.target.value);
}
function handclick(){
  setcnt(cnt+1);
}
  return(
    <div>
     <Searchbar changecity={change} update={handclick}></Searchbar>
     <Weathercard weather={weather}></Weathercard>
    </div>
  )
}

export default App
