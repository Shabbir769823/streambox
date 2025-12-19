// anime.js - Anime Page Script
document.addEventListener('DOMContentLoaded', function() {
    loadAnime();
});

function loadAnime() {
    showLoading('anime-list');
    
    fetch(`${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=16&with_original_language=ja&sort_by=popularity.desc`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch anime');
            return response.json();
        })
        .then(data => {
            displayAnime(data.results);
        })
        .catch(error => {
            console.error('Error loading anime:', error);
            showError('anime-list', 'Failed to load anime. Please check your connection.');
        });
}

function displayAnime(animeList) {
    const box = document.getElementById('anime-list');
    if (!box) return;
    
    if (!animeList || animeList.length === 0) {
        box.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-dragon"></i>
                <h3>No anime found</h3>
                <p>Try refreshing the page</p>
            </div>
        `;
        return;
    }
    
    box.innerHTML = '';
    
    animeList.forEach(anime => {
        const card = createAnimeCard(anime);
        box.innerHTML += card;
    });
    
    // Add hover effects to cards
    addAnimeCardHoverEffects();
}

function createAnimeCard(anime) {
    const title = anime.name || 'Unknown Title';
    const posterPath = anime.poster_path ? IMG_URL + anime.poster_path : FALLBACK_IMAGE;
    const rating = anime.vote_average ? anime.vote_average.toFixed(1) : 'N/A';
    const year = anime.first_air_date ? anime.first_air_date.substring(0,4) : 'N/A';
    
    return `
        <div class="movie-card" onclick="location.href='tv-details.html?id=${anime.id}'">
            <img src="${posterPath}" 
                 alt="${title}" 
                 onerror="this.src='${FALLBACK_IMAGE}'">
            <div class="card-badge anime-badge">Anime</div>
            <div class="card-rating">
                <i class="fas fa-star"></i> ${rating}
            </div>
            <p>${title} (${year})</p>
        </div>
    `;
}

function addAnimeCardHoverEffects() {
    document.querySelectorAll('#anime-list .movie-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Add this to your style.css for the anime badge
const animeStyle = document.createElement('style');
animeStyle.textContent = `
    .anime-badge {
        background: linear-gradient(90deg, #ff0080, #ff8c00) !important;
    }
`;
document.head.appendChild(animeStyle);