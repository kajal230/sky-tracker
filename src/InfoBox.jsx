import { useState } from 'react';
import "./InfoBox.css";
import Card from '@mui/material/Card';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';
export default function InfoBox({info}){
const INIT_URL="https://media.istockphoto.com/id/2175083463/photo/new-delhi-delhi-india-fire-truck-spraying-water-over-delhi-streets-amid-pollution-emergency.webp?a=1&b=1&s=612x612&w=0&k=20&c=M-M-0G2h5claKSoJDulPHau74xPvqheMVp7Xg0WjaZ8="
   const HOT_URL="https://images.unsplash.com/photo-1529852766667-d93fae7b267c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHN1bW1lciUyMHBpY3R1cmV8ZW58MHx8MHx8fDA%3D";
   const COLD_URL="https://images.unsplash.com/photo-1647420918413-0718792134ee?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d2ludGVyJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D";
   const RAIN_URL=" https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.webp?a=1&b=1&s=612x612&w=0&k=20&c=sw_CRZcGopaGHDWqtT1M8y64k5uCcq-nro55Bw3YzyQ=";
  
    return(
        <div className='infobox'>
            
            <div className='cardContainer'> 
              <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity>40  ?RAIN_URL : info.temp>15 ? COLD_URL : HOT_URL}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {info.city}
        { info.humidity>40  ?<ThunderstormIcon/> : info.temp>15 ?<AcUnitIcon/> : <SunnyIcon/> }
        </Typography>
        <Typography variant="body2"  color= 'text.secondary' component={"span"}>
           
        <div>Temperature:{info.temp}&deg;C</div>
        <br></br>
        <div>Humidity:{info.humidity}</div>
        <br></br>
        <div>Temperatue maximum:{info.tempMax}&deg;C</div>
        <br></br>

        <div>Temperature minimum:{info.tempMin}&deg;C</div>
        <br></br>
       
        <div>The weather can be described as {info.weather} and feels like {info.feelslike}</div>
        </Typography>
      </CardContent>
      
    </Card>
        </div>
        </div>
    )
}