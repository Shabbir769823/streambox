// hindi-telugu.js - Hindi and Telugu Movies Script
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();
    let languageCode = '';
    
    if (currentPage === 'hindi.html') {
        languageCode = 'hi';
        showLoading('hindi-list');
    } else if (currentPage === 'telugu.html') {
        languageCode = 'te';
        showLoading('telugu-list');
    }
    
    if (!languageCode) return;
    
    fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_original_language=${languageCode}&sort_by=popularity.desc`)
        .then(response => {
            if (!response.ok) throw new Error('Network error');
            return response.json();
        })
        .then(data => {
            const elementId = currentPage === 'hindi.html' ? 'hindi-list' : 'telugu-list';
            const box = document.getElementById(elementId);
            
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
            const elementId = currentPage === 'hindi.html' ? 'hindi-list' : 'telugu-list';
            showError(elementId, 'Failed to load movies. Please check your connection.');
        });
});