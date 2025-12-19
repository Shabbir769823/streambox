// movie.js - Movie Details Page Script
document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = urlParams.get('id');
    
    if (!movieId) {
        showError('movie-detail-container', 'Movie ID not found');
        return;
    }
    
    loadMovieDetails(movieId);
});

function loadMovieDetails(movieId) {
    showLoading('movie-detail-container');
    
    fetch(`${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&append_to_response=credits,videos,similar`)
        .then(response => {
            if (!response.ok) throw new Error('Failed to fetch movie details');
            return response.json();
        })
        .then(movie => {
            displayMovieDetails(movie);
        })
        .catch(error => {
            console.error('Error loading movie details:', error);
            showError('movie-detail-container', 'Failed to load movie details. Please try again.');
        });
}

function displayMovieDetails(movie) {
    const container = document.getElementById('movie-detail-container');
    if (!container) return;
    
    const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    const itemId = `movie_${movie.id}`;
    const inWatchlist = watchlist.includes(itemId);
    
    // Format genres
    const genres = movie.genres ? movie.genres.map(g => g.name).join(', ') : 'N/A';
    
    // Format runtime
    const runtime = movie.runtime ? `${movie.runtime} min` : 'N/A';
    
    // Format release year
    const releaseYear = movie.release_date ? movie.release_date.substring(0,4) : 'N/A';
    
    // Format rating
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
    
    container.innerHTML = `
        <div class="movie-detail-box">
            <img src="${movie.poster_path ? IMG_URL + movie.poster_path : FALLBACK_IMAGE}" 
                 alt="${movie.title}" 
                 class="detail-poster"
                 onerror="this.src='${FALLBACK_IMAGE}'">
            
            <div class="detail-info">
                <h1>${movie.title}</h1>
                
                <div class="detail-meta">
                    <div class="rating">
                        <i class="fas fa-star"></i> ${rating}
                    </div>
                    <div class="year">${releaseYear}</div>
                    <div class="runtime">${runtime}</div>
                    <div class="genre-tag">${genres}</div>
                </div>
                
                <div class="overview">
                    <h3>Overview</h3>
                    <p>${movie.overview || 'No description available.'}</p>
                </div>
                
                <div class="action-buttons">
                    <button class="watch-btn" onclick="playMovie(${movie.id})">
                        <i class="fas fa-play"></i> Watch Now
                    </button>
                    <button class="trailer-btn" onclick="playTrailer(${movie.id})">
                        <i class="fas fa-play-circle"></i> Trailer
                    </button>
                    <button class="watchlist-btn-detail ${inWatchlist ? 'active' : ''}" 
                            onclick="toggleWatchlist('movie', ${movie.id}, this)">
                        <i class="${inWatchlist ? 'fas' : 'far'} fa-bookmark"></i> 
                        ${inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}
                    </button>
                </div>
            </div>
        </div>
        
        ${movie.credits && movie.credits.cast && movie.credits.cast.length > 0 ? `
        <div class="cast-section">
            <h2 class="section-title">Cast</h2>
            <div class="cast-grid">
                ${movie.credits.cast.slice(0, 10).map(actor => `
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
        
        ${movie.videos && movie.videos.results && movie.videos.results.length > 0 ? `
        <div class="videos-section">
            <h2 class="section-title">Videos</h2>
            <div class="video-grid">
                ${movie.videos.results.slice(0, 3).map(video => `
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
        
        ${movie.similar && movie.similar.results && movie.similar.results.length > 0 ? `
        <div class="similar-section">
            <h2 class="section-title">Similar Movies</h2>
            <div class="grid">
                ${movie.similar.results.slice(0, 6).map(similar => `
                    <div class="movie-card" onclick="location.href='movie.html?id=${similar.id}'">
                        <img src="${similar.poster_path ? IMG_URL + similar.poster_path : FALLBACK_IMAGE}" 
                             alt="${similar.title}"
                             onerror="this.src='${FALLBACK_IMAGE}'">
                        <p>${similar.title}</p>
                        <div class="card-badge">Movie</div>
                        <div class="card-rating">
                            <i class="fas fa-star"></i> ${similar.vote_average ? similar.vote_average.toFixed(1) : 'N/A'}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
        ` : ''}
    `;
    
    // Add hover effects
    addCardHoverEffects();
}

function playMovie(movieId) {
    showNotification('Playing movie... This is a demo feature.', 'info');
}

function playTrailer(movieId) {
    const trailer = document.querySelector('iframe');
    if (trailer) {
        trailer.scrollIntoView({ behavior: 'smooth' });
        showNotification('Playing trailer...', 'info');
    } else {
        showNotification('No trailer available', 'info');
    }
}

function toggleWatchlist(type, id, button) {
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    const itemId = `${type}_${id}`;
    
    const index = watchlist.indexOf(itemId);
    if (index === -1) {
        watchlist.push(itemId);
        showNotification(`${type === 'movie' ? 'Movie' : 'TV Show'} added to Watchlist!`, 'success');
        button.innerHTML = `<i class="fas fa-bookmark"></i> In Watchlist`;
        button.classList.add('active');
    } else {
        watchlist.splice(index, 1);
        showNotification(`${type === 'movie' ? 'Movie' : 'TV Show'} removed from Watchlist!`, 'info');
        button.innerHTML = `<i class="far fa-bookmark"></i> Add to Watchlist`;
        button.classList.remove('active');
    }
    
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
}

function addCardHoverEffects() {
    // Add hover effects to cast cards
    document.querySelectorAll('.cast-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effects to video items
    document.querySelectorAll('.video-item').forEach(video => {
        video.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        video.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effects to similar movie cards
    document.querySelectorAll('.similar-section .movie-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}