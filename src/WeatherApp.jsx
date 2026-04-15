import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState} from "react";

export default function WeatherApp() {
    const[weatherInfo, setweatherInfo]= useState({
        city:"Goa",
        temp:24,
        feelslike:25,
        tempmax:25.05,
        tempmin:25.05,
        humidity:47,
        weather:"haze",
    });

    let updateInfo = (newinfo)=>{
        setweatherInfo(newinfo);
    };
    return (
        <div style={{ textAlign: "center"}}>
            <h2>Weather App by  Delta</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}