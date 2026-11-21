const temperature = 8;
const windSpeed = 10;

function calculateWindChill() {
    return 13.12 + (0.6215 * temperature) - (11.37 * Math.pow(windSpeed, 0.16)) + (0.3965 * temperature * Math.pow(windSpeed, 0.16));
}

if (temperature <= 10 && windSpeed > 4.8) {
    const windChill = calculateWindChill();
    document.querySelector("#wind-chill").textContent = `${windChill.toFixed(1)} °C`;
} else {
    document.querySelector("#wind-chill").textContent = "N/A";
} 

const currentYear = document.querySelector("#current-year");

const today = new Date();

currentYear.textContent = today.getFullYear();

const lastModified = document.querySelector("#last-modified");

lastModified.textContent = `Last Modified: ${document.lastModified}`;