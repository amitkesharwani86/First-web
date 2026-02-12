document.getElementById('calculateBtn').addEventListener('click', function() {
    const username = document.getElementById('username').value;
    const electricityUsed = parseFloat(document.getElementById('inputelectric').value);
    const rate = parseFloat(document.getElementById('rate').value);

    if (!username || isNaN(electricityUsed) || isNaN(rate)) {
        alert('Please fill in all fields with valid values.');
        return;
    }

    const amountToPay = electricityUsed * rate;

    document.getElementById('Usernameput').textContent = `User: ${username}`;
    document.getElementById('electricityused').textContent = `Electricity Used: ${electricityUsed} kWh`;
    document.getElementById('rateDisplay').textContent = `Rate: ₹${rate} per kWh`;
    document.getElementById('amounttopay').textContent = `Amount to Pay: ₹${amountToPay.toFixed(2)}`;
});

document.getElementById('resetBtn').addEventListener('click', function() {
    document.getElementById('username').value = '';
    document.getElementById('inputelectric').value = '';
    document.getElementById('rate').value = '';
    document.getElementById('Usernameput').textContent = '';
    document.getElementById('electricityused').textContent = '';
    document.getElementById('rateDisplay').textContent = '';
    document.getElementById('amounttopay').textContent = '';
});


