const API_KEY = "Yq5piOovbIIIDy3UpBDB2Db3QHdapVl3ax0d5gOG"; 
const BASE_URL = "https://api.nasa.gov/planetary/apod";
let currentData = null;

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    fetchScienceData();
    displayFavorites();
});

// Fetch Data
async function fetchScienceData(date = "") {
    const loader = document.getElementById('content-loader');
    const card = document.getElementById('fact-card');
    loader.classList.remove('hidden');
    card.classList.add('hidden');

    try {
        const url = date ? `${BASE_URL}?api_key=${API_KEY}&date=${date}` : `${BASE_URL}?api_key=${API_KEY}`;
        const response = await fetch(url);
        currentData = await response.json();

        document.getElementById('title').innerText = currentData.title;
        document.getElementById('explanation').innerText = currentData.explanation;
        document.getElementById('date-text').innerText = currentData.date;

        const mediaContainer = document.getElementById('media-container');
        mediaContainer.innerHTML = currentData.media_type === "image" 
            ? `<img src="${currentData.url}">` 
            : `<iframe src="${currentData.url}" frameborder="0"></iframe>`;

        loader.classList.add('hidden');
        card.classList.remove('hidden');
    } catch (e) {
        loader.innerText = "Error loading data.";
    }
}

// Random Date Generator
document.getElementById('random-btn').addEventListener('click', () => {
    const start = new Date(1995, 5, 16).getTime();
    const end = new Date().getTime();
    const randomDate = new Date(start + Math.random() * (end - start)).toISOString().split('T')[0];
    fetchScienceData(randomDate);
});

// Share Logic
document.getElementById('share-btn').addEventListener('click', async () => {
    const shareData = {
        title: currentData.title,
        text: `Check out this science fact: ${currentData.title}`,
        url: currentData.url
    };
    if (navigator.share) await navigator.share(shareData);
    else alert("Link copied: " + currentData.url);
});

// Favorites Logic
document.getElementById('fav-btn').addEventListener('click', () => {
    let favs = JSON.parse(localStorage.getItem('scienceFavs')) || [];
    if (!favs.find(f => f.date === currentData.date)) {
        favs.push({ title: currentData.title, date: currentData.date, url: currentData.url });
        localStorage.setItem('scienceFavs', JSON.stringify(favs));
        displayFavorites();
    }
});

function displayFavorites() {
    const list = document.getElementById('favorites-list');
    const favs = JSON.parse(localStorage.getItem('scienceFavs')) || [];
    list.innerHTML = favs.map(f => `
        <div class="fav-item">
            <span><strong>${f.date}</strong>: ${f.title}</span>
            <a href="${f.url}" target="_blank">View Content</a>
        </div>
    `).join('');
}