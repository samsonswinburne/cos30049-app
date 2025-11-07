document.getElementById('checkButton').addEventListener('click', async () => {
  const button = document.getElementById('checkButton');
  const status = document.getElementById('status');
  
  // Show loading
  button.disabled = true;
  button.textContent = 'Analyzing...';
  status.style.display = 'none';
  
  try {
    // Get current tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Check if on email site
    const url = tab.url;
    if (!url.includes('mail.google.com') && !url.includes('outlook') && !url.includes('mail.yahoo.com')) {
      status.textContent = 'Please open Gmail, Outlook, or Yahoo Mail';
      status.style.display = 'block';
      return;
    }
    
    // Extract email
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'extractEmail' });
    
    if (!response || !response.success) {
      status.textContent = 'Could not extract email. Open an email first.';
      status.style.display = 'block';
      return;
    }

    // Right before const apiResponse = await fetch(...)
console.log('Sending to API:', {
  email: response.sender,
  subject: response.subject,
  body: response.body,
  advanced: 0
});
    
    // Call API
    const apiResponse = await fetch('http://localhost:8000/api/getPrediction', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    email: response.sender,
    subject: response.subject || "",  // Add fallback for empty subject
    body: response.body,
    advanced: 0
  })
});
    
    if (!apiResponse.ok) {
      throw new Error('API error');
    }
    
    const result = await apiResponse.json();
    const spamChance = Math.round(result.spamChance * 100);
    
    // Show result in popup only with color coding
let statusClass = '';
let statusIcon = '';
let statusText = '';
let displayPercentage = spamChance;

if (spamChance >= 70) {
  // High spam - RED
  statusClass = 'spam-high';
  statusIcon = '⚠️';
  statusText = 'HIGH SPAM RISK';
} else if (spamChance >= 40) {
  // Medium spam - ORANGE
  statusClass = 'spam-medium';
  statusIcon = '⚠️';
  statusText = 'MODERATE RISK';
} else {
  // Low spam - GREEN
  statusClass = 'spam-low';
  statusIcon = '✅';
  statusText = 'SAFE EMAIL';
  displayPercentage = 100 - spamChance; // Show "safe" percentage instead
}

status.className = 'status ' + statusClass;
status.innerHTML = `
  <span class="status-icon">${statusIcon}</span>
  <span class="status-percentage">${displayPercentage}%</span>
  <span class="status-label">${statusText}</span>
`;
status.style.display = 'block';
    
  } catch (error) {
    status.textContent = 'Error. Make sure backend is running.';
    status.style.display = 'block';
  } finally {
    button.disabled = false;
    button.textContent = 'Check for Spam';
  }
});