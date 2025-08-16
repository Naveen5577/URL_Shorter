async function shortenUrl() {
    const longUrl = document.getElementById('longUrl').value.trim();
    const resultDiv = document.getElementById('result');
    const errorDiv = document.getElementById('error');
    const loadingDiv = document.getElementById('loading');
    
    if (!longUrl) {
        showError('Please enter a URL');
        return;
    }
    
    hideAll();
    loadingDiv.classList.remove('hidden');
    
    try {
        const response = await fetch('/api/url/shorten', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ longUrl })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            document.getElementById('shortUrl').value = data.shortUrl;
            document.getElementById('originalUrl').textContent = data.longUrl;
            resultDiv.classList.remove('hidden');
        } else {
            showError(data || 'Failed to shorten URL');
        }
    } catch (error) {
        showError('Network error. Please try again.');
    } finally {
        loadingDiv.classList.add('hidden');
    }
}

function copyUrl() {
    const shortUrlInput = document.getElementById('shortUrl');
    shortUrlInput.select();
    document.execCommand('copy');
    
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = 'Copied!';
    button.style.background = '#28a745';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '#28a745';
    }, 2000);
}

function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

function hideAll() {
    document.getElementById('result').classList.add('hidden');
    document.getElementById('error').classList.add('hidden');
    document.getElementById('loading').classList.add('hidden');
}

document.getElementById('longUrl').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        shortenUrl();
    }
});