import fetch from "node-fetch";

const apiKey = "d9b5e02fd63719c8fc25451f1959bef4";
const ciudad = "Guatemala";

async function obtenerClima(ciudad, apiKey) {
    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${apiKey}`,
            { 
                method: "GET",
                headers: { "Content-Type": "application/json" }
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();

        if (data.cod && data.cod !== 200) {
            throw new Error(`API error: ${data.message || 'Unknown error'}`);
        }

        if (!data.main || !data.weather) {
            throw new Error('Datos del clima incompletos');
        }

        //Temperatura en Kelvin convertida a Celsius
        const kelvinToCelsius = (temp) => (temp - 273.15).toFixed(2);

        return {
            temperatura: kelvinToCelsius(data.main.temp),
            humedad: data.main.humidity,
            descripcion: data.weather[0].description
        };
    } catch (error) {
        throw new Error("Error al obtener datos del clima: " + error.message);
    }
}

obtenerClima(ciudad, apiKey)
    .then(clima => {
        console.log(`La temperatura actual en ${ciudad} es de ${clima.temperatura} °C`);
        console.log(`La humedad actual en ${ciudad} es de ${clima.humedad} %`);
        console.log(`La descripción del clima en ${ciudad} es: ${clima.descripcion}`);
    })
    .catch(error => {
        console.error(error.message);
    });