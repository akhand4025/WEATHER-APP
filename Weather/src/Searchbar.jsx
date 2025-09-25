export function Searchbar({changecity,update}){
    return(
<div className="parent">
<h1>Weather</h1>
 <input type="text"  placeholder ="Enter a City" onChange={changecity}></input>{' '}
 <button onClick={update}>Search</button>
 </div>
    )
}