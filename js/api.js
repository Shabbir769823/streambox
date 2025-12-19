// // api.js - API Configuration and Utility Functions
// const API_KEY = "9a7d07c1ab7baeaa1ac9256a7ae868f9";
// const BASE_URL = "https://api.themoviedb.org/3";
// const IMG_URL = "https://image.tmdb.org/t/p/w500";
// const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80";

// // Show loading spinner
// function showLoading(elementId) {
//     const element = document.getElementById(elementId);
//     if (element) {
//         element.innerHTML = `
//             <div class="loading-container">
//                 <div class="spinner"></div>
//                 <p>Loading content...</p>
//             </div>
//         `;
//     }
// }

// // Show error message
// function showError(elementId, message) {
//     const element = document.getElementById(elementId);
//     if (element) {
//         element.innerHTML = `
//             <div class="error-container">
//                 <i class="fas fa-exclamation-triangle"></i>
//                 <h3>Oops! Something went wrong</h3>
//                 <p>${message}</p>
//                 <button onclick="window.location.reload()" style="
//                     background: linear-gradient(90deg, #00d4ff, #0077ff);
//                     color: white;
//                     border: none;
//                     padding: 10px 25px;
//                     border-radius: 25px;
//                     cursor: pointer;
//                     font-weight: 600;
//                     margin-top: 20px;
//                 ">Try Again</button>
//             </div>
//         `;
//     }
// }

// // Show notification
// function showNotification(message, type = 'success') {
//     const existingNotif = document.querySelector('.notification');
//     if (existingNotif) existingNotif.remove();
    
//     const notification = document.createElement('div');
//     notification.className = `notification ${type}`;
//     notification.innerHTML = `
//         <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
//         <span>${message}</span>
//     `;
    
//     document.body.appendChild(notification);
    
//     setTimeout(() => notification.classList.add('show'), 10);
    
//     setTimeout(() => {
//         notification.classList.remove('show');
//         setTimeout(() => notification.remove(), 300);
//     }, 3000);
// }

// // Handle image errors
// function handleImageError(img) {
//     img.src = FALLBACK_IMAGE;
//     img.alt = "Image not available";
// }

// // Create movie card HTML
// function createMovieCard(movie, isTV = false) {
//     const title = isTV ? movie.name : movie.title;
//     const posterPath = movie.poster_path ? IMG_URL + movie.poster_path : FALLBACK_IMAGE;
//     const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
//     const year = isTV ? 
//         (movie.first_air_date ? movie.first_air_date.substring(0,4) : 'N/A') : 
//         (movie.release_date ? movie.release_date.substring(0,4) : 'N/A');
    
//     return `
//         <div class="movie-card" onclick="location.href='movie.html?id=${movie.id}'">
//             <img src="${posterPath}" alt="${title}" onerror="handleImageError(this)">
//             <p>${title} (${year})</p>
//         </div>
//     `;
// }

// api.js - Updated with better movie/TV handling
const API_KEY = "9a7d07c1ab7baeaa1ac9256a7ae868f9";
const BASE_URL = "https://api.themoviedb.org/3";
const IMG_URL = "https://image.tmdb.org/t/p/w500";
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80";

// Show loading spinner
function showLoading(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `
            <div class="loading-container">
                <div class="spinner"></div>
                <p>Loading content...</p>
            </div>
        `;
    }
}

// Show error message
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = `
            <div class="error-container">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Oops! Something went wrong</h3>
                <p>${message}</p>
                <button onclick="window.location.reload()" style="
                    background: linear-gradient(90deg, #00d4ff, #0077ff);
                    color: white;
                    border: none;
                    padding: 10px 25px;
                    border-radius: 25px;
                    cursor: pointer;
                    font-weight: 600;
                    margin-top: 20px;
                ">Try Again</button>
            </div>
        `;
    }
}

// Show notification
function showNotification(message, type = 'success') {
    const existingNotif = document.querySelector('.notification');
    if (existingNotif) existingNotif.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Handle image errors
function handleImageError(img) {
    img.src = FALLBACK_IMAGE;
    img.alt = "Image not available";
}

// Create movie/TV card HTML - UPDATED to handle both types
function createMediaCard(item, isTV = false) {
    const title = isTV ? item.name : item.title;
    const posterPath = item.poster_path ? IMG_URL + item.poster_path : FALLBACK_IMAGE;
    const rating = item.vote_average ? item.vote_average.toFixed(1) : "N/A";
    const year = isTV ? 
        (item.first_air_date ? item.first_air_date.substring(0,4) : 'N/A') : 
        (item.release_date ? item.release_date.substring(0,4) : 'N/A');
    
    // Determine the correct link based on type
    const detailPage = isTV ? 'tv-details.html' : 'movie.html';
    
    return `
        <div class="movie-card" onclick="location.href='${detailPage}?id=${item.id}&type=${isTV ? 'tv' : 'movie'}'">
            <img src="${posterPath}" alt="${title}" onerror="handleImageError(this)">
            <div class="card-badge">${isTV ? 'TV' : 'Movie'}</div>
            <p>${title} (${year})</p>
            <div class="card-rating">
                <i class="fas fa-star"></i> ${rating}
            </div>
        </div>
    `;
}

// For backward compatibility
function createMovieCard(movie, isTV = false) {
    return createMediaCard(movie, isTV);
}