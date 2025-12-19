// genres.js - Genres Page Script
document.addEventListener('DOMContentLoaded', function() {
    // Load first genre by default
    loadGenre(28); // Action
});

function loadGenre(genreId) {
    showLoading('genre-list');
    
    fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${genreId}&sort_by=popularity.desc`)
        .then(response => {
            if (!response.ok) throw new Error('Network error');
            return response.json();
        })
        .then(data => {
            const box = document.getElementById('genre-list');
            if (!box) return;
            
            if (!data.results || data.results.length === 0) {
                box.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-film"></i>
                        <h3>No movies found in this genre</h3>
                        <p>Try another genre</p>
                    </div>
                `;
                return;
            }
            
            box.innerHTML = '';
            data.results.forEach(movie => {
                const card = createMovieCard(movie);
                box.innerHTML += card;
            });
        })
        .catch(error => {
            console.error('Error:', error);
            showError('genre-list', 'Failed to load movies. Please check your connection.');
        });
}