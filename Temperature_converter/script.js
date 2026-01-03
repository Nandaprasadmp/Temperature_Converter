function convertTemperature() {
    const tempInput = document.getElementById('inputTemp').value;
    const unit = document.getElementById('inputUnit').value;
    const display = document.getElementById('resultDisplay');
    const bgLayer = document.getElementById('bgLayer');
    const btn = document.getElementById('convertBtn');
    const statusMsg = document.getElementById('statusMsg');

    const temp = parseFloat(tempInput);

    // 1. Validation check
    if (isNaN(temp)) {
        display.innerText = "Error!";
        statusMsg.innerText = "Please enter a valid number first.";
        return;
    }

    // 2. Perform Math
    let celsius, resultText;
    if (unit === "C") {
        celsius = temp;
        resultText = `${((temp * 9/5) + 32).toFixed(2)}°F | ${(temp + 273.15).toFixed(2)}K`;
    } else if (unit === "F") {
        celsius = (temp - 32) * 5/9;
        resultText = `${celsius.toFixed(2)}°C | ${(celsius + 273.15).toFixed(2)}K`;
    } else {
        celsius = temp - 273.15;
        resultText = `${celsius.toFixed(2)}°C | ${((celsius * 9/5) + 32).toFixed(2)}°F`;
    }

    // 3. Update Text Result
    display.innerText = resultText;

    // 4. Update Background only NOW (On Click)
    if (celsius <= 0) {
        // Snow/Cold Image
        bgLayer.style.backgroundImage = "url('https://images.unsplash.com/photo-1453306458620-5bbef13a5bca?auto=format&fit=crop&w=1600&q=80')";
        btn.style.background = "linear-gradient(45deg, #1e3c72, #2a5298)";
        statusMsg.innerText = "❄️ It's freezing!";
    } 
    else if (celsius > 0 && celsius <= 30) {
        // Pleasant Nature Image
        bgLayer.style.backgroundImage = "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1600&q=80')";
        btn.style.background = "linear-gradient(45deg, #11998e, #38ef7d)";
        statusMsg.innerText = "🍃 Pleasant weather.";
    } 
    else {
        // Hot Desert Image
        bgLayer.style.backgroundImage = "url('https://images.unsplash.com/photo-1447601932606-2b63e2e64331?auto=format&fit=crop&w=1600&q=80')";
        btn.style.background = "linear-gradient(45deg, #f12711, #f5af19)";
        statusMsg.innerText = "🔥 Warning: Extreme heat!";
    }
}