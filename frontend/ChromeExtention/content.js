// Email provider detection and extraction
const EMAIL_PROVIDERS = {
  GMAIL: 'gmail',
  OUTLOOK: 'outlook',
  YAHOO: 'yahoo'
};

function detectProvider() {
  const hostname = window.location.hostname;
  if (hostname.includes('mail.google.com')) return EMAIL_PROVIDERS.GMAIL;
  if (hostname.includes('outlook')) return EMAIL_PROVIDERS.OUTLOOK;
  if (hostname.includes('mail.yahoo.com')) return EMAIL_PROVIDERS.YAHOO;
  return null;
}

function extractEmailGmail() {
  try {
    // Extract sender
    const senderElement = document.querySelector('span.go');
    let sender = '';
    
    if (senderElement) {
      const emailSpan = senderElement.querySelector('span[email]');
      if (emailSpan) {
        const email = emailSpan.getAttribute('email');
        const nameElement = senderElement.querySelector('.gD');
        const name = nameElement ? nameElement.getAttribute('name') || nameElement.textContent : '';
        sender = name ? `${name} <${email}>` : email;
      }
    }
    
    // Fallback method
    if (!sender) {
      const emailAttr = document.querySelector('[email]');
      sender = emailAttr ? emailAttr.getAttribute('email') : '';
    }
    
    // Extract subject
    const subjectElement = document.querySelector('h2.hP');
    const subject = subjectElement ? subjectElement.textContent.trim() : '';
    
    // Extract body
    const bodyElement = document.querySelector('div.a3s.aiL');
    const body = bodyElement ? bodyElement.innerText.trim() : '';
    
    return { sender, subject, body };
  } catch (error) {
    console.error('Gmail extraction error:', error);
    return { sender: '', subject: '', body: '' };
  }
}

function extractEmailOutlook() {
  try {
    // Extract sender
    let sender = '';
    const senderElement = document.querySelector('[aria-label*="From"]') || 
                         document.querySelector('.uGR2T');
    
    if (senderElement) {
      const text = senderElement.textContent || senderElement.innerText;
      sender = text.replace('From:', '').trim();
    }
    
    // Extract subject
    let subject = '';
    const subjectElement = document.querySelector('[aria-label*="Subject"]') || 
                          document.querySelector('.rps_b93e');
    
    if (subjectElement) {
      subject = (subjectElement.textContent || subjectElement.innerText).replace('Subject:', '').trim();
    }
    
    // Extract body
    let body = '';
    const bodyElement = document.querySelector('[role="document"]') || 
                       document.querySelector('.rps_1c62') ||
                       document.querySelector('[aria-label="Message body"]');
    
    if (bodyElement) {
      body = bodyElement.innerText.trim();
    }
    
    return { sender, subject, body };
  } catch (error) {
    console.error('Outlook extraction error:', error);
    return { sender: '', subject: '', body: '' };
  }
}

function extractEmailYahoo() {
  try {
    // Extract sender
    let sender = '';
    const senderElement = document.querySelector('[data-test-id="message-from"]');
    
    if (senderElement) {
      sender = senderElement.textContent.trim();
    }
    
    // Extract subject
    let subject = '';
    const subjectElement = document.querySelector('[data-test-id="message-subject"]');
    
    if (subjectElement) {
      subject = subjectElement.textContent.trim();
    }
    
    // Extract body
    let body = '';
    const bodyElement = document.querySelector('[data-test-id="message-view-body-content"]');
    
    if (bodyElement) {
      body = bodyElement.innerText.trim();
    }
    
    return { sender, subject, body };
  } catch (error) {
    console.error('Yahoo extraction error:', error);
    return { sender: '', subject: '', body: '' };
  }
}

function extractEmail() {
  const provider = detectProvider();
  
  switch (provider) {
    case EMAIL_PROVIDERS.GMAIL:
      return extractEmailGmail();
    case EMAIL_PROVIDERS.OUTLOOK:
      return extractEmailOutlook();
    case EMAIL_PROVIDERS.YAHOO:
      return extractEmailYahoo();
    default:
      return { sender: '', subject: '', body: '' };
  }
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractEmail') {
    const emailData = extractEmail();
    
    if (emailData.sender && emailData.body) {
      sendResponse({ 
        success: true, 
        sender: emailData.sender, 
        subject: emailData.subject, 
        body: emailData.body 
      });
    } else {
      sendResponse({ 
        success: false, 
        error: 'Could not extract email data. Make sure an email is open.' 
      });
    }
    return true;
  }
  
  if (request.action === 'showResult') {
    showSpamOverlay(request.data);
    sendResponse({ success: true });
    return true;
  }
});

function showSpamOverlay(data) {
  // Remove existing overlay
  const existing = document.getElementById('spam-detector-overlay');
  if (existing) existing.remove();
  
  const spamChance = parseInt(data.spamChance);
  const isSpam = data.label === 1;
  
  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'spam-detector-overlay';
  overlay.className = 'spam-detector-slide-in';
  
  // Determine warning level and styling
  let warningIcon, warningText, barColor, buttonClass, buttonText;
  
  if (spamChance >= 70) {
    warningIcon = '⚠️';
    warningText = `⚠️ WARNING ⚠️<br>This Email is ${spamChance}% likely to be spam`;
    barColor = '#e74c3c';
    buttonClass = 'spam-high';
    buttonText = `⚠️ ${spamChance}% Spam Likelihood`;
  } else if (spamChance >= 40) {
    warningIcon = '⚠️';
    warningText = `This Email has a ${spamChance}%<br>likelihood to be spam`;
    barColor = '#f39c12';
    buttonClass = 'spam-medium';
    buttonText = `${spamChance}% Spam Likelihood`;
  } else {
    warningIcon = '✅';
    warningText = `This Email has a ${spamChance}%<br>likelihood to be spam`;
    barColor = '#4caf50';
    buttonClass = 'legitimate';
    buttonText = `${spamChance}% Spam Likelihood`;
  }
  
  overlay.innerHTML = `
    <div class="spam-detector-header">
      <span class="spam-detector-icon">✉️</span>
      <span class="spam-detector-title">Spam Detector</span>
    </div>
    
    <div class="spam-detector-message">
      ${warningText}
    </div>
    
    <div class="spam-detector-bar-container">
      <div class="spam-detector-bar" style="width: ${spamChance}%; background: ${barColor};"></div>
    </div>
    
    <button class="spam-detector-button ${buttonClass}">
      ${buttonText}
    </button>
  `;
  
  document.body.appendChild(overlay);
  
  // Auto-hide after duration from config
  const duration = window.SPAM_DETECTOR_CONFIG?.OVERLAY_DURATION || 10000;
  setTimeout(() => {
    overlay.classList.remove('spam-detector-slide-in');
    overlay.classList.add('spam-detector-slide-out');
    setTimeout(() => overlay.remove(), 500);
  }, duration);
  
  // Click to dismiss
  overlay.addEventListener('click', () => {
    overlay.classList.remove('spam-detector-slide-in');
    overlay.classList.add('spam-detector-slide-out');
    setTimeout(() => overlay.remove(), 500);
  });
}