// tv-details.js - TV Show Details Page Script
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const tvId = urlParams.get('id');
    
    if (!tvId) {
        showError('tv-detail-container', 'TV Show ID not found');
        return;
    }
    
    loadTVDetails(tvId);
});

function loadTVDetails(tvId) {
    fetch(`${BASE_URL}/tv/${tvId}?api_key=${API_KEY}&append_to_response=credits,videos,similar`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch TV show details');
            return response.json();
        })
        .then(tvShow => {
            displayTVDetails(tvShow);
        })
        .catch(error => {
            console.error('Error:', error);
            showError('tv-detail-container', 'Failed to load TV show details. Please try again.');
        });
}

function displayTVDetails(tvShow) {
    const container = document.getElementById('tv-detail-container');
    const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    const inWatchlist = watchlist.includes(`tv_${tvShow.id}`);
    
    // Format genres
    const genres = tvShow.genres ? tvShow.genres.map(g => g.name).join(', ') : 'N/A';
    
    // Format seasons and episodes
    const seasons = tvShow.number_of_seasons || 'N/A';
    const episodes = tvShow.number_of_episodes || 'N/A';
    
    container.innerHTML = `
        <div class="movie-detail-box">
            <img src="${IMG_URL + tvShow.poster_path}" 
                 alt="${tvShow.name}" 
                 class="detail-poster"
                 onerror="this.src='${FALLBACK_IMAGE}'">
            
            <div class="detail-info">
                <h1>${tvShow.name}</h1>
                
                <div class="detail-meta">
                    <div class="rating">
                        <i class="fas fa-star"></i> ${tvShow.vote_average ? tvShow.vote_average.toFixed(1) : 'N/A'}
                    </div>
                    <div class="year">${tvShow.first_air_date ? tvShow.first_air_date.substring(0,4) : 'N/A'}</div>
                    <div class="runtime">Seasons: ${seasons}</div>
                    <div class="genre-tag">${genres}</div>
                </div>
                
                <div class="tv-meta">
                    <div class="tv-info">
                        <span><i class="fas fa-tv"></i> ${tvShow.status || 'N/A'}</span>
                        <span><i class="fas fa-calendar"></i> ${tvShow.first_air_date || 'N/A'}</span>
                        <span><i class="fas fa-list-ol"></i> ${episodes} Episodes</span>
                    </div>
                </div>
                
                <div class="overview">
                    <h3>Overview</h3>
                    <p>${tvShow.overview || 'No description available.'}</p>
                </div>
                
                <div class="action-buttons">
                    <button class="watch-btn" onclick="playTV(${tvShow.id})">
                        <i class="fas fa-play"></i> Watch Now
                    </button>
                    <button class="trailer-btn" onclick="playTrailerTV('${tvShow.id}')">
                        <i class="fas fa-play-circle"></i> Trailer
                    </button>
                    <button class="watchlist-btn-detail ${inWatchlist ? 'active' : ''}" 
                            onclick="toggleTVWatchlist(${tvShow.id}, this)">
                        <i class="${inWatchlist ? 'fas' : 'far'} fa-bookmark"></i> 
                        ${inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                    </button>
                </div>
            </div>
        </div>
        
        ${tvShow.credits && tvShow.credits.cast.length > 0 ? `
        <div class="cast-section">
            <h2 class="section-title">Cast</h2>
            <div class="cast-grid">
                ${tvShow.credits.cast.slice(0, 10).map(actor => `
                    <div class="cast-card">
                        <img src="${actor.profile_path ? IMG_URL + actor.profile_path : FALLBACK_IMAGE}" 
                             alt="${actor.name}"
                             onerror="this.src='${FALLBACK_IMAGE}'">
                        <p class="cast-name">${actor.name}</p>
                        <p class="cast-character">${actor.character}</p>
                    </div>
                `).join('')}
            </div>
        </div>
        ` : ''}
        
        ${tvShow.videos && tvShow.videos.results.length > 0 ? `
        <div class="videos-section">
            <h2 class="section-title">Videos</h2>
            <div class="video-grid">
                ${tvShow.videos.results.slice(0, 3).map(video => `
                    <div class="video-item">
                        <iframe src="https://www.youtube.com/embed/${video.key}" 
                                title="${video.name}"
                                allowfullscreen></iframe>
                        <p class="video-title">${video.name}</p>
                    </div>
                `).join('')}
            </div>
        </div>
        ` : ''}
        
        ${tvShow.seasons && tvShow.seasons.length > 0 ? `
        <div class="seasons-section">
            <h2 class="section-title">Seasons</h2>
            <div class="seasons-grid">
                ${tvShow.seasons.slice(0, 5).map(season => `
                    <div class="season-card">
                        <img src="${season.poster_path ? IMG_URL + season.poster_path : FALLBACK_IMAGE}" 
                             alt="${season.name}"
                             onerror="this.src='${FALLBACK_IMAGE}'">
                        <div class="season-info">
                            <h4>${season.name}</h4>
                            <p>${season.episode_count} Episodes</p>
                            <p>${season.air_date ? season.air_date.substring(0,4) : ''}</p>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        ` : ''}
        
        ${tvShow.similar && tvShow.similar.results.length > 0 ? `
        <div class="similar-section">
            <h2 class="section-title">Similar TV Shows</h2>
            <div class="grid">
                ${tvShow.similar.results.slice(0, 6).map(similar => `
                    <div class="movie-card" onclick="location.href='tv-details.html?id=${similar.id}'">
                        <img src="${similar.poster_path ? IMG_URL + similar.poster_path : FALLBACK_IMAGE}" 
                             alt="${similar.name}"
                             onerror="this.src='${FALLBACK_IMAGE}'">
                        <p>${similar.name}</p>
                    </div>
                `).join('')}
            </div>
        </div>
        ` : ''}
    `;
}

function playTV(tvId) {
    showNotification('Playing TV show... This is a demo feature.', 'info');
}

function playTrailerTV(tvId) {
    const trailer = document.querySelector('iframe');
    if (trailer) {
        trailer.scrollIntoView({ behavior: 'smooth' });
        showNotification('Playing trailer...', 'info');
    } else {
        showNotification('No trailer available', 'info');
    }
}

function toggleTVWatchlist(tvId, button) {
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    const itemId = `tv_${tvId}`;
    
    const index = watchlist.indexOf(itemId);
    if (index === -1) {
        watchlist.push(itemId);
        showNotification('Added to Watchlist!', 'success');
        button.innerHTML = '<i class="fas fa-bookmark"></i> In Watchlist';
        button.classList.add('active');
    } else {
        watchlist.splice(index, 1);
        showNotification('Removed from Watchlist!', 'info');
        button.innerHTML = '<i class="far fa-bookmark"></i> Add to Watchlist';
        button.classList.remove('active');
    }
    
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
}