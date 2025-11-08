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
    
    console.log('[Spam Detector Popup] Current tab URL:', tab.url);
    
    // Check if on email site
    const url = tab.url;
    if (!url.includes('mail.google.com') && !url.includes('outlook') && !url.includes('mail.yahoo.com')) {
      status.textContent = 'Please open Gmail, Outlook, or Yahoo Mail';
      status.className = 'status';
      status.style.display = 'block';
      return;
    }
    
    console.log('[Spam Detector Popup] Sending extractEmail message to content script...');
    
    // Extract email
    const response = await chrome.tabs.sendMessage(tab.id, { action: 'extractEmail' });
    
    console.log('[Spam Detector Popup] Extract response:', response);
    
    if (!response || !response.success) {
      status.textContent = response?.error || 'Could not extract email. Open an email first.';
      status.className = 'status';
      status.style.display = 'block';
      return;
    }

    console.log('[Spam Detector Popup] Sending to API:', {
      email: response.sender,
      subject: response.subject,
      bodyLength: response.body.length
    });
    
    // Call API
    const apiResponse = await fetch('http://localhost:8000/api/getPrediction', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        email: response.sender,
        subject: response.subject || "",
        body: response.body,
        advanced: 0
      })
    });
    
    console.log('[Spam Detector Popup] API response status:', apiResponse.status);
    
    if (!apiResponse.ok) {
      const errorText = await apiResponse.text();
      console.error('[Spam Detector Popup] API error:', errorText);
      throw new Error(`API error: ${apiResponse.status}`);
    }
    
    const result = await apiResponse.json();
    console.log('[Spam Detector Popup] API result:', result);
    
    const spamChance = Math.round(result.spamChance * 100);
    
    // Show result in popup with color coding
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
    console.error('[Spam Detector Popup] Error:', error);
    
    let errorMessage = 'Error analyzing email.';
    
    if (error.message.includes('Could not establish connection')) {
      errorMessage = 'Extension error. Try refreshing the page.';
    } else if (error.message.includes('API error') || error.message.includes('Failed to fetch')) {
      errorMessage = 'Backend not running. Start the server on port 8000.';
    }
    
    status.textContent = errorMessage;
    status.className = 'status';
    status.style.display = 'block';
  } finally {
    button.disabled = false;
    button.textContent = 'Check for Spam';
  }
});

console.log('[Spam Detector Popup] Popup script loaded');
