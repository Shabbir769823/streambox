// tv.js - TV Shows Page Script
document.addEventListener('DOMContentLoaded', function() {
    loadTVShows();
});

function loadTVShows() {
    showLoading('tv-list');
    
    fetch(`${BASE_URL}/tv/popular?api_key=${API_KEY}&page=1`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch TV shows');
            return response.json();
        })
        .then(data => {
            displayTVShows(data.results);
        })
        .catch(error => {
            console.error('Error loading TV shows:', error);
            showError('tv-list', 'Failed to load TV shows. Please check your connection.');
        });
}

function displayTVShows(tvShows) {
    const box = document.getElementById('tv-list');
    if (!box) return;
    
    if (!tvShows || tvShows.length === 0) {
        box.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-tv"></i>
                <h3>No TV shows found</h3>
                <p>Try refreshing the page</p>
            </div>
        `;
        return;
    }
    
    box.innerHTML = '';
    
    tvShows.forEach(tv => {
        const card = createTVCard(tv);
        box.innerHTML += card;
    });
    
    // Add hover effects to cards
    addTVCardHoverEffects();
}

function createTVCard(tv) {
    const title = tv.name || 'Unknown Title';
    const posterPath = tv.poster_path ? IMG_URL + tv.poster_path : FALLBACK_IMAGE;
    const rating = tv.vote_average ? tv.vote_average.toFixed(1) : 'N/A';
    const year = tv.first_air_date ? tv.first_air_date.substring(0,4) : 'N/A';
    const episodes = tv.number_of_episodes || 'N/A';
    
    return `
        <div class="movie-card" onclick="location.href='tv-details.html?id=${tv.id}'">
            <img src="${posterPath}" 
                 alt="${title}" 
                 onerror="this.src='${FALLBACK_IMAGE}'">
            <div class="card-badge">TV Show</div>
            <div class="card-rating">
                <i class="fas fa-star"></i> ${rating}
            </div>
            <div class="tv-episodes">
                <i class="fas fa-play-circle"></i> ${episodes} episodes
            </div>
            <p>${title} (${year})</p>
        </div>
    `;
}

function addTVCardHoverEffects() {
    document.querySelectorAll('#tv-list .movie-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Add TV episodes styling
const tvStyle = document.createElement('style');
tvStyle.textContent = `
    .tv-episodes {
        position: absolute;
        bottom: 60px;
        right: 10px;
        background: rgba(0, 0, 0, 0.7);
        color: #00d4ff;
        padding: 5px 10px;
        border-radius: 15px;
        font-size: 0.8rem;
        display: flex;
        align-items: center;
        gap: 5px;
    }
`;
document.head.appendChild(tvStyle);