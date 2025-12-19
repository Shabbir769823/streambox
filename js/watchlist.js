// watchlist.js - Watchlist Page Script
document.addEventListener('DOMContentLoaded', function() {
    loadWatchlist();
});

function loadWatchlist() {
    const watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    const box = document.getElementById("watchlist");
    
    if (!box) return;
    
    if (watchlist.length === 0) {
        box.innerHTML = `
            <div class="empty-state">
                <i class="far fa-bookmark"></i>
                <h3>Your watchlist is empty</h3>
                <p>Add movies and TV shows to your watchlist to see them here</p>
                <button onclick="location.href='index.html'" style="
                    background: linear-gradient(90deg, #00d4ff, #0077ff);
                    color: white;
                    border: none;
                    padding: 12px 30px;
                    border-radius: 25px;
                    cursor: pointer;
                    font-weight: 600;
                    margin-top: 20px;
                ">Browse Content</button>
            </div>
        `;
        return;
    }
    
    showLoading('watchlist');
    
    // Separate movie and TV IDs
    const movieIds = [];
    const tvIds = [];
    
    watchlist.forEach(item => {
        if (item.startsWith('movie_')) {
            movieIds.push(item.replace('movie_', ''));
        } else if (item.startsWith('tv_')) {
            tvIds.push(item.replace('tv_', ''));
        }
    });
    
    // Fetch movies
    const moviePromises = movieIds.map(id => 
        fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}`)
            .then(response => {
                if (!response.ok) throw new Error('Failed to fetch movie');
                return response.json();
            })
            .then(movie => ({...movie, type: 'movie'}))
            .catch(() => null)
    );
    
    // Fetch TV shows
    const tvPromises = tvIds.map(id => 
        fetch(`${BASE_URL}/tv/${id}?api_key=${API_KEY}`)
            .then(response => {
                if (!response.ok) throw new Error('Failed to fetch TV show');
                return response.json();
            })
            .then(tv => ({...tv, type: 'tv'}))
            .catch(() => null)
    );
    
    // Combine all promises
    Promise.all([...moviePromises, ...tvPromises])
        .then(items => {
            box.innerHTML = '';
            
            const validItems = items.filter(item => item !== null);
            
            if (validItems.length === 0) {
                box.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-exclamation-circle"></i>
                        <h3>Could not load watchlist items</h3>
                        <p>Try refreshing the page</p>
                    </div>
                `;
                return;
            }
            
            // Sort by type (movies first, then TV shows)
            validItems.sort((a, b) => {
                if (a.type === 'movie' && b.type === 'tv') return -1;
                if (a.type === 'tv' && b.type === 'movie') return 1;
                return 0;
            });
            
            validItems.forEach(item => {
                const card = createWatchlistCard(item);
                box.innerHTML += card;
            });
            
            // Add hover effects and remove buttons
            addWatchlistCardHoverEffects();
            setupRemoveButtons();
        })
        .catch(error => {
            console.error('Error loading watchlist:', error);
            showError('watchlist', 'Failed to load watchlist. Please try again.');
        });
}

function createWatchlistCard(item) {
    const isTV = item.type === 'tv';
    const title = isTV ? item.name : item.title;
    const posterPath = item.poster_path ? IMG_URL + item.poster_path : FALLBACK_IMAGE;
    const rating = item.vote_average ? item.vote_average.toFixed(1) : 'N/A';
    const year = isTV ? 
        (item.first_air_date ? item.first_air_date.substring(0,4) : 'N/A') : 
        (item.release_date ? item.release_date.substring(0,4) : 'N/A');
    
    const detailPage = isTV ? 'tv-details.html' : 'movie.html';
    const itemId = isTV ? `tv_${item.id}` : `movie_${item.id}`;
    
    return `
        <div class="movie-card watchlist-card" data-id="${itemId}">
            <img src="${posterPath}" 
                 alt="${title}" 
                 onclick="location.href='${detailPage}?id=${item.id}'"
                 onerror="this.src='${FALLBACK_IMAGE}'">
            <div class="card-badge ${isTV ? 'tv-badge' : 'movie-badge'}">
                ${isTV ? 'TV Show' : 'Movie'}
            </div>
            <div class="card-rating">
                <i class="fas fa-star"></i> ${rating}
            </div>
            <p onclick="location.href='${detailPage}?id=${item.id}'">${title} (${year})</p>
            <div class="watchlist-actions">
                <button class="watch-now-btn" onclick="location.href='${detailPage}?id=${item.id}'">
                    <i class="fas fa-play"></i> Watch Now
                </button>
                <button class="remove-btn" onclick="removeFromWatchlist('${itemId}', this)">
                    <i class="fas fa-times"></i> Remove
                </button>
            </div>
        </div>
    `;
}

function addWatchlistCardHoverEffects() {
    document.querySelectorAll('.watchlist-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

function setupRemoveButtons() {
    document.querySelectorAll('.remove-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
}

function removeFromWatchlist(itemId, button) {
    let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
    const index = watchlist.indexOf(itemId);
    
    if (index !== -1) {
        watchlist.splice(index, 1);
        localStorage.setItem("watchlist", JSON.stringify(watchlist));
        
        // Get the card element
        const card = button.closest('.watchlist-card');
        
        // Animate removal
        card.style.transform = 'scale(0.9)';
        card.style.opacity = '0';
        
        setTimeout(() => {
            card.remove();
            
            // Check if watchlist is now empty
            const box = document.getElementById("watchlist");
            if (box && box.children.length === 0) {
                location.reload();
            }
        }, 300);
        
        showNotification('Removed from Watchlist!', 'info');
    }
}

// Add watchlist-specific styles
const watchlistStyle = document.createElement('style');
watchlistStyle.textContent = `
    .watchlist-actions {
        position: absolute;
        bottom: 60px;
        left: 0;
        right: 0;
        padding: 0 15px;
        display: flex;
        gap: 10px;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
    
    .watchlist-card:hover .watchlist-actions {
        opacity: 1;
    }
    
    .watch-now-btn, .remove-btn {
        flex: 1;
        padding: 8px;
        border-radius: 20px;
        border: none;
        cursor: pointer;
        font-weight: 600;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        font-size: 0.85rem;
    }
    
    .watch-now-btn {
        background: linear-gradient(90deg, #00d4ff, #0077ff);
        color: white;
    }
    
    .watch-now-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0, 212, 255, 0.3);
    }
    
    .remove-btn {
        background: rgba(255, 71, 87, 0.1);
        color: #ff4757;
        border: 1px solid rgba(255, 71, 87, 0.3);
    }
    
    .remove-btn:hover {
        background: rgba(255, 71, 87, 0.2);
        transform: translateY(-2px);
    }
    
    .movie-badge {
        background: linear-gradient(90deg, #00d4ff, #0077ff) !important;
    }
    
    .tv-badge {
        background: linear-gradient(90deg, #ff6b6b, #ffa500) !important;
    }
`;
document.head.appendChild(watchlistStyle);