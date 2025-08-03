document.getElementById('savings-form').addEventListener('submit', function(event) {
    event.preventDefault();

    // Get input values
    const futureValue = parseFloat(document.getElementById('target-value').value);
    const annualInterestRate = parseFloat(document.getElementById('annual-interest-rate').value);
    const years = parseInt(document.getElementById('years').value);

    // Calculate monthly savings
    const monthlyInterestRate = annualInterestRate / 12 / 100;
    const totalMonths = years * 12;
    const monthlySavings = futureValue * monthlyInterestRate / ((1 + monthlyInterestRate) ** totalMonths - 1);

    // Display result
    document.getElementById('result').textContent = `You need to save approximately ${monthlySavings.toFixed(2)} pesos per month.`;
});
