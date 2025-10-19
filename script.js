function convertTemperature() {
    const temp = parseFloat(document.getElementById("tempInput").value);
    const scale = document.getElementById("scale").value;
    const resultDiv = document.getElementById("result");
  
    if (isNaN(temp)) {
      resultDiv.innerHTML = "<p>Please enter a valid number!</p>";
      return;
    }
  
    let celsius, fahrenheit, kelvin;
  
    if (scale === "celsius") {
      celsius = temp;
      fahrenheit = (temp * 9/5) + 32;
      kelvin = temp + 273.15;
    } else if (scale === "fahrenheit") {
      celsius = (temp - 32) * 5/9;
      fahrenheit = temp;
      kelvin = celsius + 273.15;
    } else if (scale === "kelvin") {
      celsius = temp - 273.15;
      fahrenheit = (celsius * 9/5) + 32;
      kelvin = temp;
    }
  
    resultDiv.innerHTML = `
      <p><b>Celsius:</b> ${celsius.toFixed(2)} °C</p>
      <p><b>Fahrenheit:</b> ${fahrenheit.toFixed(2)} °F</p>
      <p><b>Kelvin:</b> ${kelvin.toFixed(2)} K</p>
    `;
  }