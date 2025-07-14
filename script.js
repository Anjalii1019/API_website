async function getWeather() {
  const city = document.getElementById("locationInput").value;
  const url = `https://wttr.in/${city}?format=j1`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const area = data.nearest_area[0].areaName[0].value;
    const region = data.nearest_area[0].region[0].value;
    const country = data.nearest_area[0].country[0].value;
    const current = data.current_condition[0];

    document.getElementById("weatherResult").innerHTML = `
      <h2>${area}, ${region}, ${country}</h2>
      <p> Temperature: ${current.temp_C}°C</p>
      <p> Weather: ${current.weatherDesc[0].value}</p>
      <p> Humidity: ${current.humidity}%</p>
    `;
  } catch (error) {
    console.error("Fetch error:", error);
    document.getElementById("weatherResult").innerHTML = "Error fetching data.";
  }
}

