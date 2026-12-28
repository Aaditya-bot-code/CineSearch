# 🎬 CineSearch – Movie Discovery App

CineSearch is a movie search application built using HTML, CSS, and JavaScript. It allows users to search for movies, explore movie details, and save their favorite movies.

## ✨ Features

- Search movies by title.
- View movie details, including plot, genre, director, actors, and IMDb rating.
- Add movies to Favorites.
- Remove movies from Favorites.
- Prevent duplicate favorites.
- Save favorites using Local Storage.
- Responsive design for mobile and desktop.

## 📸 Screenshots

### Search Results
![Search Results](screenshots/search-results.png)

### Movie Details
![Movie Details](screenshots/movie-details.png)

### My Favorites
![My Favorites](screenshots/favorites.png)

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- OMDb API
- Browser Local Storage

## 🔑 API Configuration

This project uses the OMDb API.

1. Get an API key from [OMDb API](https://www.omdbapi.com/apikey.aspx).
2. Create a `config.js` file in the project root.
3. Add your API key:

```javascript
const API_KEY = "YOUR_API_KEY";
```

4. Open `index.html` in your browser.

**Note:** `config.js` is excluded through `.gitignore` and is not included in the GitHub repository. Since this is a frontend project, the API key can still be viewed in the browser by users.

## 🚀 How to Run

1. Clone or download this repository.
2. Create your own `config.js` with a valid OMDb API key.
3. Open `index.html` in your browser.

## 👨‍💻 Author

Aaditya Ram