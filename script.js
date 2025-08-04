function calculateTip() {
  const billAmount = parseFloat(document.getElementById('billAmount').value);
  const serviceQuality = parseFloat(
    document.getElementById('serviceQuality').value
  );

  if (isNaN(billAmount) || billAmount <= 0) {
    alert('Please enter a valid bill amount');
    return;
  }

  const tipAmount = billAmount * serviceQuality;
  document.getElementById(
    'result'
  ).textContent = `Tip Amount: £${tipAmount.toFixed(2)}`;
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth',
    });
  });
});
