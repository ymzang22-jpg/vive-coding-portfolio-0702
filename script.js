const API_KEY = '3403d4537cd021baafac56ab3914f722';
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR`;
const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
const BACKDROP_BASE = 'https://image.tmdb.org/t/p/original';

const moviesRow = document.getElementById('movies-row');
const loading = document.getElementById('loading');
const hero = document.getElementById('hero');
const heroTitle = document.getElementById('hero-title');
const heroDate = document.getElementById('hero-date');
const heroOverview = document.getElementById('hero-overview');

function formatReleaseDate(dateString) {
  if (!dateString) return '개봉일 미정';

  const [year, month, day] = dateString.split('-');
  return `${year}년 ${Number(month)}월 ${Number(day)}일 개봉`;
}

function getPosterUrl(posterPath) {
  return posterPath
    ? `${IMAGE_BASE}${posterPath}`
    : 'https://via.placeholder.com/300x450/2a2a2a/666?text=No+Image';
}

function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';

  const poster = document.createElement('img');
  poster.className = 'movie-card__poster';
  poster.src = getPosterUrl(movie.poster_path);
  poster.alt = movie.title;
  poster.loading = 'lazy';

  const title = document.createElement('p');
  title.className = 'movie-card__title';
  title.textContent = movie.title;

  const date = document.createElement('p');
  date.className = 'movie-card__date';
  date.textContent = formatReleaseDate(movie.release_date);

  card.appendChild(poster);
  card.appendChild(title);
  card.appendChild(date);

  card.addEventListener('click', () => setHero(movie));

  return card;
}

function setHero(movie) {
  heroTitle.textContent = movie.title;
  heroDate.textContent = formatReleaseDate(movie.release_date);
  heroOverview.textContent = movie.overview || '줄거리 정보가 없습니다.';

  if (movie.backdrop_path) {
    hero.style.backgroundImage = `url(${BACKDROP_BASE}${movie.backdrop_path})`;
  }
}

async function fetchMovies() {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`API 요청 실패: ${response.status}`);
    }

    const data = await response.json();
    const movies = data.results;

    if (!movies || movies.length === 0) {
      loading.textContent = '상영 중인 영화가 없습니다.';
      return;
    }

    loading.remove();

    setHero(movies[0]);

    movies.forEach((movie) => {
      moviesRow.appendChild(createMovieCard(movie));
    });
  } catch (error) {
    loading.className = 'error';
    loading.textContent = `영화를 불러오지 못했습니다: ${error.message}`;
    heroTitle.textContent = '오류가 발생했습니다';
  }
}

fetchMovies();
