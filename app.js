
// const API_KEY = `https://www.omdbapi.com/?i=tt3896198&apikey=3b0bbd7`
const API_KEY = `3b0bbd7`
const BASE_URL = `https://www.omdbapi.com/`
// elements to select
// search form
const searchForm = document.querySelector('#search-form')
const inputEl = document.querySelector('#search-input')

const movieGridEl = document.querySelector('#movie-grid')

const movieModalEl = document.querySelector('.modal')
// const modalContentEl = document.querySelector('.modal-content')
const modalBody = document.querySelector('.modal-body')
const closeModalBtn = document.querySelector('.close-btn')

let currentMovies = []


searchForm.addEventListener('submit', function(e) {
        e.preventDefault()
        const input = inputEl.value
        console.log(input)
        searchMovies(input)
})

movieGridEl.addEventListener('click', function(e) {
        const card = e.target.closest('.movie-card')
        console.log(card)
        const id = card.dataset.id
        movieModalEl.classList.remove('hidden')
        getMovieDetails(id)
})

closeModalBtn.addEventListener('click', function() {
        movieModalEl.classList.add('hidden')
})

async function searchMovies(input) {
        try{
                const url = `${BASE_URL}?apikey=${API_KEY}&s=${input}`
                const response = await fetch(url);
                const data = await response.json();
                
                console.log(data);

                if (data.Response === 'True')
                console.log(data.Search)
                renderMovies(data.Search)
                
        } catch(err) {
                console.error(err)
        }
    
}



function renderMovies(movies) {
        movieGridEl.innerHTML = ''
        const markup = movies.map((movie) => { 
                return `<div class="movie-card" data-id="${movie.imdbID}">
                    <img src="${movie.Poster}" alt="${movie.Title}">
                    <div class="movie-info">
                        <h3>${movie.Title}</h3>
                        <p>${movie.Year} • <span class="type">${movie.Type}</span></p>
                    </div>
                </div>`
        }).join(' ')

        movieGridEl.insertAdjacentHTML('beforeend', markup)
        console.log(markup)
}

async function getMovieDetails(id) {
        try{

                const url =  `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`
                const response = await fetch(url);
                const data = await response.json();
                console.log(data)
                renderModal(data)


        } catch(err) {
                console.error(err)
        }
}

function renderModal(movie) {
        const markup = `
                    <div class="modal-flex">
                        <div class="modal-left">
                            <img src="${movie.Poster}" alt="${movie.Title}" id="modal-poster">
                        </div>
                        <div class="modal-right">
                            <h2 id="modal-title">${movie.Title}</h2>
                            <p id="modal-plot">${movie.Plot}</p>
                            <div class="modal-meta">
                                <p><strong>Director:</strong> <span id="modal-director">${movie.Director}</span></p>
                                <p><strong>Actors:</strong> <span id="modal-actors">${movie.Actors}</span></p>
                                <p><strong>IMDb Rating:</strong> <span id="modal-rating">${movie.imdbRating}</span></p>
                            </div>
                        </div>
                    </div>`
        modalBody.innerHTML = ''
        modalBody.insertAdjacentHTML('beforeend', markup)
}

window.addEventListener('keydown', (e) => {
    // Check if the key pressed is "Escape" AND if the modal is currently visible
    if (e.key === 'Escape' && !movieModalEl.classList.contains('hidden')) {
        movieModalEl.classList.add('hidden');
    }
});

movieModalEl.addEventListener('click', (e) => {
    // If the element clicked (e.target) IS exactly the modal overlay
    if (e.target === movieModalEl) {
        movieModalEl.classList.add('hidden');
    }
});