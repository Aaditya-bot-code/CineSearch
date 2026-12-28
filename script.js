
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const movieContainer = document.getElementById("movie-container");
const favoritesContainer = document.getElementById("favorites-container");
const movieModal = document.getElementById("movie-modal");
const modalContent = document.getElementById("modal-content");
const closeModal = document.getElementById("close-modal");

let storedFavorites = localStorage.getItem("favorites");
let favorites = storedFavorites ? JSON.parse(storedFavorites) : [];
let searchResults = [];

const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}&s=`;


// Render search results
function renderSearchResults(movies) {
    movieContainer.innerHTML = "";

    movies.forEach(movie => {
        const isFavorite = favorites.some(fav =>
            fav.imdbID === movie.imdbID
        );

        const poster = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster";

        const movieCard = `
            <div class="movie-card" data-id="${movie.imdbID}">
                <img src="${poster}" alt="${movie.Title}">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
                <p class="movie-type">${movie.Type}</p>
                <button class="favorite-btn" data-id="${movie.imdbID}">
                    ${isFavorite ? "❤️ Added to Favorites" : "❤️ Add to Favorites"}
                </button>
            </div>
        `;

        movieContainer.insertAdjacentHTML("beforeend", movieCard);
    });
}


// Search movies
async function searchMovies() {
    const query = searchInput.value.trim();

    if (query === "") {
        alert("Please enter a movie name");
        return;
    }

    try {
        movieContainer.innerHTML =
            `<p class="loading-message">Loading movies...</p>`;

        const response = await fetch(`${API_URL}${encodeURIComponent(query)}`);
        const data = await response.json();

        searchResults = data.Search || [];

        if (data.Response === "False") {
            movieContainer.innerHTML =
                `<p class="error-message">${data.Error}</p>`;
            return;
        }

        renderSearchResults(searchResults);

    } catch (error) {
        movieContainer.innerHTML =
            `<p class="error-message">Something went wrong. Please try again.</p>`;
    }
}


// Get movie details
async function getMovieDetails(imdbID) {
    const OMDB_URL =
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`;

    try {
        const response = await fetch(OMDB_URL);
        const data = await response.json();

        if (data.Response === "False") {
            alert("Unable to load movie details.");
            return;
        }

        const poster = data.Poster !== "N/A"
            ? data.Poster
            : "https://placehold.co/300x450?text=No+Poster";

        modalContent.innerHTML = `
            <div class="movie-details">
                <img src="${poster}" alt="${data.Title}">
                <div class="movie-info">
                    <h3>${data.Title}</h3>
                    <p><strong>Year:</strong> ${data.Year}</p>
                    <p><strong>Plot:</strong> ${data.Plot}</p>
                    <p><strong>Genre:</strong> ${data.Genre}</p>
                    <p><strong>Director:</strong> ${data.Director}</p>
                    <p><strong>Actors:</strong> ${data.Actors}</p>
                    <p><strong>IMDb Rating:</strong> ${data.imdbRating}/10</p>
                </div>
            </div>
        `;

        movieModal.style.display = "flex";

    } catch (error) {
        alert("Something went wrong while loading movie details.");
    }
}


// Render favorites
function renderFavorites() {
    favoritesContainer.innerHTML = "";

    favorites.forEach(movie => {
        const poster = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://placehold.co/300x450?text=No+Poster";

        const movieCard = `
            <div class="movie-card" data-id="${movie.imdbID}">
                <img src="${poster}" alt="${movie.Title}">
                <h3>${movie.Title}</h3>
                <p>${movie.Year}</p>
                <button class="remove-favorite-btn" data-id="${movie.imdbID}">
                    Remove
                </button>
            </div>
        `;

        favoritesContainer.insertAdjacentHTML("beforeend", movieCard);
    });
}


// Add and open movie cards
movieContainer.addEventListener("click", (event) => {
    const favoriteBtn = event.target.closest(".favorite-btn");

    if (favoriteBtn) {
        event.stopPropagation();

        const imdbID = favoriteBtn.dataset.id;

        const selectedMovie = searchResults.find(movie =>
            movie.imdbID === imdbID
        );

        if (!selectedMovie) return;

        const favoriteMovie = {
            imdbID: selectedMovie.imdbID,
            Title: selectedMovie.Title,
            Year: selectedMovie.Year,
            Poster: selectedMovie.Poster
        };

        const alreadyFavorite = favorites.some(movie =>
            movie.imdbID === imdbID
        );

        if (alreadyFavorite) {
            alert("Movie already added to favorites!");
            return;
        }

        favorites.push(favoriteMovie);

        localStorage.setItem("favorites", JSON.stringify(favorites));

        renderFavorites();
        renderSearchResults(searchResults);

        return;
    }

    const movieCard = event.target.closest(".movie-card");

    if (movieCard) {
        getMovieDetails(movieCard.dataset.id);
    }
});


// Remove movies from favorites
favoritesContainer.addEventListener("click", (event) => {
    const removeBtn = event.target.closest(".remove-favorite-btn");

    if (!removeBtn) return;

    const imdbID = removeBtn.dataset.id;

    favorites = favorites.filter(movie =>
        movie.imdbID !== imdbID
    );

    localStorage.setItem("favorites", JSON.stringify(favorites));

    renderFavorites();
    renderSearchResults(searchResults);
});


// Search button and Enter key
searchButton.addEventListener("click", searchMovies);

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchMovies();
    }
});


// Close movie modal
closeModal.addEventListener("click", () => {
    movieModal.style.display = "none";
});

movieModal.addEventListener("click", (event) => {
    if (event.target === movieModal) {
        movieModal.style.display = "none";
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        movieModal.style.display = "none";
    }
});


// Load saved favorites on page load
renderFavorites();
