function performSearch() {
    const query = document.getElementById('searchBox').value;
    if (query) {
        const isUrl = /^(ftp|http|https):\/\/[^ "]+$/.test(query);
        const googleSearchUrl = 'https://www.google.com/search?q=';
        const targetUrl = isUrl ? query : googleSearchUrl + encodeURIComponent(query);

        window.location.href = targetUrl;
    }
}

document.getElementById('searchBox').addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        performSearch();
    }
});

function searchGoogle() {
    const query = document.getElementById('searchBox').value;
    if (query) {
        // Navigate to Google search results in the same window
        window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    }
}

const voiceSearchBtn = document.getElementById('voiceSearchBtn');
const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

recognition.continuous = false;
recognition.interimResults = false;
recognition.lang = 'en-US';

voiceSearchBtn.addEventListener('click', () => {
    recognition.start();
    console.log('Voice recognition started. Please speak...');
});

recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    console.log('Voice input:', transcript);
    // Change the current page to display Google search results
    const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(transcript)}`;
    window.location.href = googleSearchUrl;
};

recognition.onerror = (event) => {
    console.error('Error occurred in recognition: ' + event.error);
};

recognition.onend = () => {
    console.log('Voice recognition ended.');
};

function showAlert() {
    alert("!!This Feature Coming Soon!!");
};

function seeAlert() {
    alert("This language supported soon!!");
};