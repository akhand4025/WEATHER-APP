export function Weathercard({weather,}){
    return(
        <div className="weather-card ">
         <h2>{weather.city}{' '}|{' '}{weather.region}</h2>
         <h2>{weather.country}</h2>
         <h4>image</h4>
         <h4>Temperature:{weather.temperature}</h4>
        <img src={weather.image}></img>
         <h4>Windspeed :{weather.windspeed}</h4>
        
        </div>
    )
}