// cartoons.js - Cartoons Page Script
document.addEventListener('DOMContentLoaded', function() {
    showLoading('cartoon-list');
    
    fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=16&sort_by=popularity.desc`)
        .then(response => {
            if (!response.ok) throw new Error('Network error');
            return response.json();
        })
        .then(data => {
            const box = document.getElementById('cartoon-list');
            if (!box) return;
            
            if (!data.results || data.results.length === 0) {
                box.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-child"></i>
                        <h3>No cartoons found</h3>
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
            showError('cartoon-list', 'Failed to load cartoons. Please check your connection.');
        });
});