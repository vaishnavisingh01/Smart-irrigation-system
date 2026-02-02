
// Update card values
// --------- Fake IoT Sensor Data ---------
let soilMoisture = 45;
let temperature = 28;
let humidity = 65;
let pumpOn = false;

// Update cards
document.getElementById("moistureCard").innerText = `Soil Moisture\n${soilMoisture}%`;
document.getElementById("tempCard").innerText = `Temperature\n${temperature}°C`;
document.getElementById("humidityCard").innerText = `Humidity\n${humidity}%`;

// Pump control
const pumpBtn = document.getElementById("pumpBtn");
const pumpStatusText = document.getElementById("pumpStatusText");

pumpBtn.addEventListener("click", () => {
    pumpOn = !pumpOn;

    if (pumpOn) {
        pumpStatusText.innerText = "ON";
        pumpBtn.innerText = "Turn OFF";
        pumpBtn.style.backgroundColor = "#16a34a";
    } else {
        pumpStatusText.innerText = "OFF";
        pumpBtn.innerText = "Turn ON";
        pumpBtn.style.backgroundColor = "#0aa2d4";
    }
});

const autoMode = document.getElementById("autoMode");

autoMode.addEventListener("change", () => {
    if (autoMode.checked) {
        pumpBtn.disabled = true;
        pumpBtn.style.opacity = "0.6";
        pumpStatusText.innerText = "AUTO";
    } else {
        pumpBtn.disabled = false;
        pumpBtn.style.opacity = "1";
        pumpStatusText.innerText = pumpOn ? "ON" : "OFF";
    }
});



// --------- Moisture Line Chart ---------
const moistureCtx = document.getElementById('moistureChart').getContext('2d');

new Chart(moistureCtx, {
    type: 'line',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Soil Moisture (%)',
            data: [40, 42, 45, 43, 46, 48, 45],
            borderWidth: 2,
            fill: false
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                max: 100
            }
        }
    }
});

// --------- Water Usage Bar Chart ---------
const waterCtx = document.getElementById('waterUsageChart').getContext('2d');

new Chart(waterCtx, {
    type: 'bar',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
            label: 'Water Usage (Liters)',
            data: [120, 150, 100, 170, 140, 160, 130],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});
