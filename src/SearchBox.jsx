import { useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import "./SearchBox.css";

export default function SearchBox({updateInfo}) {
  const [city, setCity] = useState("");
  let[err, seterror]=useState(false);
  const API_URL="https://api.openweathermap.org/data/2.5/weather";
  const API_KEY="572d34afaba64d5562ff3e0377253218";

  let getWeatherInfo = async () => {
    try{
    let response=await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
    let jsonResponse = await response.json();
    let result = {
      city: city,
      temp: jsonResponse.main.temp,
      tempMin:  jsonResponse.main.temp_min,
      tempMax:  jsonResponse.main.temp_max,
      humidity:  jsonResponse.main.humidity,
      feelslike:  jsonResponse.main.feels_like,
      weather:  jsonResponse.weather[0].description,

    };
    console.log(result);
    return result;
  }catch(err){
  throw err;
  }
  };

  const handleChange = (event) => {
    setCity(event.target.value); // update text as user types
  };

  const handleSubmit = async (event) => {
    try{
    event.preventDefault(); // prevent form reload
    console.log("Searched city:", city);
    setCity(""); // clear input after submission
   let newinfo= await getWeatherInfo();
   updateInfo(newinfo);
   seterror(false);
    }catch(err){
      seterror(true);
    
    }
    
  };


  return (
    <div className="SearchBox">
     
      <form onSubmit={handleSubmit}>
        <TextField
          id="city"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br />
        <br />
        <Button variant="contained" type="submit">
          Search
        </Button>
        {err && <p style={{color:"red"}}>No such place exsist!</p>}
      </form>
    </div>
  );
}
