// ===================================
// MOVIE DATA
// ===================================

// Sample movie data organized by categories
const movies = {
    trending: [
        { title: 'Inception', genre: 'Sci-Fi, Thriller', year: '2010', match: '95%' },
        { title: 'The Matrix', genre: 'Sci-Fi, Action', year: '1999', match: '98%' },
        { title: 'Interstellar', genre: 'Sci-Fi, Drama', year: '2014', match: '96%' },
        { title: 'The Prestige', genre: 'Mystery, Thriller', year: '2006', match: '93%' },
        { title: 'Tenet', genre: 'Action, Sci-Fi', year: '2020', match: '89%' },
        { title: 'Blade Runner 2049', genre: 'Sci-Fi, Thriller', year: '2017', match: '92%' }
    ],
    popular: [
        { title: 'Breaking Bad', genre: 'Crime, Drama', year: '2008', match: '99%' },
        { title: 'Stranger Things', genre: 'Horror, Sci-Fi', year: '2016', match: '97%' },
        { title: 'The Crown', genre: 'Drama, History', year: '2016', match: '94%' },
        { title: 'Money Heist', genre: 'Crime, Thriller', year: '2017', match: '91%' },
        { title: 'The Witcher', genre: 'Fantasy, Adventure', year: '2019', match: '88%' },
        { title: 'Ozark', genre: 'Crime, Drama', year: '2017', match: '96%' }
    ],
    action: [
        { title: 'John Wick', genre: 'Action, Thriller', year: '2014', match: '97%' },
        { title: 'Mad Max: Fury Road', genre: 'Action, Adventure', year: '2015', match: '98%' },
        { title: 'The Raid', genre: 'Action, Thriller', year: '2011', match: '95%' },
        { title: 'Mission Impossible', genre: 'Action, Thriller', year: '2018', match: '94%' },
        { title: 'Atomic Blonde', genre: 'Action, Thriller', year: '2017', match: '89%' },
        { title: 'The Equalizer', genre: 'Action, Thriller', year: '2014', match: '91%' }
    ],
    comedy: [
        { title: 'The Grand Budapest Hotel', genre: 'Comedy, Drama', year: '2014', match: '96%' },
        { title: 'Superbad', genre: 'Comedy', year: '2007', match: '92%' },
        { title: 'The Hangover', genre: 'Comedy', year: '2009', match: '90%' },
        { title: 'Bridesmaids', genre: 'Comedy, Romance', year: '2011', match: '88%' },
        { title: 'Step Brothers', genre: 'Comedy', year: '2008', match: '87%' },
        { title: 'Knives Out', genre: 'Comedy, Mystery', year: '2019', match: '95%' }
    ],
    horror: [
        { title: 'Get Out', genre: 'Horror, Thriller', year: '2017', match: '98%' },
        { title: 'A Quiet Place', genre: 'Horror, Drama', year: '2018', match: '96%' },
        { title: 'The Conjuring', genre: 'Horror, Mystery', year: '2013', match: '94%' },
        { title: 'Hereditary', genre: 'Horror, Drama', year: '2018', match: '93%' },
        { title: 'It', genre: 'Horror', year: '2017', match: '91%' },
        { title: 'The Witch', genre: 'Horror, Mystery', year: '2015', match: '90%' }
    ],
    topRated: [
        { title: 'The Shawshank Redemption', genre: 'Drama', year: '1994', match: '99%' },
        { title: 'The Godfather', genre: 'Crime, Drama', year: '1972', match: '99%' },
        { title: 'Pulp Fiction', genre: 'Crime, Drama', year: '1994', match: '98%' },
        { title: 'Forrest Gump', genre: 'Drama, Romance', year: '1994', match: '97%' },
        { title: 'Fight Club', genre: 'Drama', year: '1999', match: '97%' },
        { title: 'The Lord of the Rings', genre: 'Adventure, Fantasy', year: '2001', match: '98%' }
    ]
};

// ===================================
// INITIALIZE APP ON PAGE LOAD
// ===================================

// Wait for the page to fully load before running scripts
document.addEventListener('DOMContentLoaded', function() {
    // Load all movie sections
    loadMovies('trending', movies.trending);
    loadMovies('popular', movies.popular);
    loadMovies('action', movies.action);
    loadMovies('comedy', movies.comedy);
    loadMovies('horror', movies.horror);
    loadMovies('topRated', movies.topRated);

    // Setup scroll detection for navbar
    setupNavbar();

    // Setup modal close on background click
    setupModalClickOutside();
});

// ===================================
// LOAD MOVIES INTO SECTIONS
// ===================================

/**
 * Loads movies into a specific section
 * @param {string} sectionId - The ID of the section to load movies into
 * @param {Array} movieList - Array of movie objects to display
 */
function loadMovies(sectionId, movieList) {
    const section = document.getElementById(sectionId);
    
    // Check if section exists
    if (!section) {
        console.error(`Section with id '${sectionId}' not found`);
        return;
    }

    // Clear existing content
    section.innerHTML = '';

    // Create and add movie cards
    movieList.forEach(movie => {
        const card = createMovieCard(movie);
        section.appendChild(card);
    });
}

/**
 * Creates a movie card element
 * @param {Object} movie - Movie object with title, genre, year, and match
 * @returns {HTMLElement} - The created movie card element
 */
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.textContent = movie.title;

    // Add click event to open modal with movie details
    card.addEventListener('click', function() {
        openModal(movie.title, movie.genre, movie.year, movie.match);
    });

    return card;
}

// ===================================
// NAVBAR SCROLL EFFECT
// ===================================

/**
 * Sets up the navbar to change background on scroll
 */
function setupNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        // Add 'scrolled' class when user scrolls down 50px
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===================================
// MODAL FUNCTIONS
// ===================================

/**
 * Opens the movie details modal
 * @param {string} title - Movie title
 * @param {string} genre - Movie genre
 * @param {string} year - Release year
 * @param {string} match - Match percentage
 */
function openModal(title, genre, year, match) {
    const modal = document.getElementById('movieModal');
    
    // Update modal content with movie details
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalGenre').textContent = genre;
    document.getElementById('modalYear').textContent = year;
    document.getElementById('modalMatch').textContent = match;
    
    // Show the modal
    modal.classList.add('active');
    
    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';
}

/**
 * Closes the movie details modal
 */
function closeModal() {
    const modal = document.getElementById('movieModal');
    
    // Hide the modal
    modal.classList.remove('active');
    
    // Restore body scroll
    document.body.style.overflow = 'auto';
}

/**
 * Sets up click outside modal to close
 */
function setupModalClickOutside() {
    const modal = document.getElementById('movieModal');
    
    modal.addEventListener('click', function(event) {
        // Close modal if user clicks on the background (not the content)
        if (event.target === modal) {
            closeModal();
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// ===================================
// PLAY MOVIE FUNCTION
// ===================================

/**
 * Simulates playing a movie
 */
function playMovie() {
    alert('Playing movie... 🎬\n\nThis is a demo. In a real app, this would start video playback.');
    closeModal();
}

// ===================================
// HORIZONTAL SCROLL WITH MOUSE WHEEL
// ===================================

// Add smooth horizontal scrolling to movie rows with mouse wheel
document.querySelectorAll('.movie-row').forEach(row => {
    row.addEventListener('wheel', function(event) {
        // Check if scrolling vertically
        if (Math.abs(event.deltaY) > 0) {
            event.preventDefault();
            // Scroll horizontally instead
            this.scrollLeft += event.deltaY;
        }
    });
});