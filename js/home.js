// home.js - Home Page Script
document.addEventListener('DOMContentLoaded', function() {
    showLoading('movie-list');
    
    fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`)
        .then(response => {
            if (!response.ok) throw new Error('Network error');
            return response.json();
        })
        .then(data => {
            const box = document.getElementById('movie-list');
            if (!box) return;
            
            if (!data.results || data.results.length === 0) {
                box.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-film"></i>
                        <h3>No movies found</h3>
                        <p>Try refreshing the page</p>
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
            showError('movie-list', 'Failed to load trending movies. Please check your connection.');
        });
});