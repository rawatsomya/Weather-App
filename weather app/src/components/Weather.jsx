import React,{ useState, useEffect,useRef} from 'react' 
import './Weather.css' 
import search_icon from '../assets/search.png' 
import clouds_icon from '../assets/clouds.png' 
import drizzle_icon from '../assets/drizzle.png'
 import sun_icon from '../assets/sun.png' 
 import humidity_icon from '../assets/humidity.png' 
 import snowy_icon from '../assets/snowy.png' 
 import rainy_icon from '../assets/rainy.png' 
 import wind_icon from '../assets/wind.png' 
 const Weather = () => { 
    const inputRef = useRef() 
    const [weatherData, setWeatherData] = useState(null); 
    const allIcons = { 
        "01d": sun_icon, 
        "01n": sun_icon, 
        "02d": clouds_icon, 
        "02n": clouds_icon, 
        "03d": clouds_icon,
         "03n": clouds_icon, 
         "04d": drizzle_icon, 
         "04n": drizzle_icon, 
         "09d": rainy_icon, 
         "09n": rainy_icon, 
         "10d": rainy_icon, 
         "10n": rainy_icon, 
         "13d": snowy_icon, 
         "13n": snowy_icon, 
         "50d": humidity_icon, } 
         const search = async (city)=>
            {
                 if(city === "")
                { 
                    alert("Enter City Name"); 
                    return; 
                } 
                    try{ const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`;
                         const response = await fetch(url);
                         const data = await response.json(); 
                         console.log(data);
                          const icon = allIcons[data.weather[0].icon] || sun_icon; 
                          setWeatherData({ humidity: data.main.humidity, windSpeed: data.wind.speed, temperature: Math.floor(data.main.temp), 
                            location: data.name, 
                            icon: icon }
                        ) 
                        }
                             catch(error){

                             } 
                            }
                             useEffect(()=>{ search("Dehradun"); 

                             },[]) 
                             return( 
                             <div className='weather'> 
                             <div className="search-bar"> 
                                <input ref={inputRef} type="text" placeholder='Search'/> 
                                <img 
                                src={search_icon} alt="" onClick={()=>
                                search(inputRef.current.value)}
                                /> 
                                </div> 
                                <img src={weatherData?.icon || sun_icon} alt="" className='weather-icon'/>
                                 <p className='temperature'>{weatherData?.temperature}
                                    </p> 
                                    <p className='location'>{weatherData?.location}</p> 
                                    <div className="weather-data"> <div className="col"> 
                                        <img src={humidity_icon} alt="" /> 
                                        <div> 
                                            <p>{weatherData?.humidity}%</p> 
                                        <span>Humidity</span>
                                         </div> 
                                         </div> 
                                         <div className="col">
                                             <img src={wind_icon} alt="" /> 
                                             <div> 
                                                <p>{weatherData?.windSpeed}</p> 
                                                <span>Wind Speed</span> 
                                                </div> 
                                                </div> 
                                                </div>
                                                 </div> 
                                                )
                                             }
                                        export default Weather