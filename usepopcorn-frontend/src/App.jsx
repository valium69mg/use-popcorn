import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import "./index.css";

const backendHost = import.meta.env.VITE_BACKEND_HOST

const tempMovieData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
  },
];

const tempWatchedData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

function NavBar({children}) {

  return (
    <nav className="nav-bar">
        <Logo/>
      {children}
    </nav>
  )
}

function Search({ query, setQuery }) {
  const [inputValue, setInputValue] = useState(query);
  const debouncedValue = useDebounce(inputValue, 600);

  useEffect(() => {
    setQuery(debouncedValue);
  }, [debouncedValue, setQuery]);

  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={inputValue}
      onChange={(e) => setInputValue(e.target.value)}
    />
  );
}


function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounced;
}

function NumResults({movies}) {
  return (
    <p className="num-results">
      Found <strong>{movies?.length ?? 0}</strong> results
    </p>
  )
}

function Logo() {
  return (
    <div className="logo">
        <span role="img">🍿</span>
        <h1>usePopcorn</h1>
      </div>
  )
}

function Main({children}) {

  return (
    <main className="main">
      {children}  
      </main>
    )
}

function Box({children}){
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box">
      <button
        className="btn-toggle"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? "–" : "+"}
      </button>
      {isOpen && (
        children
      )}
    </div>
  )
}

function MovieList({movies, onSelectMovie, selectedId}) {
  

  return (
    <ul className="list">
      {movies?.map((movie) => (
        <Movie onSelectMovie={onSelectMovie} selectedId={selectedId} movie={movie} key={movie.imdbID}/>
      ))}
    </ul>
  )
}

function Movie({movie, onSelectMovie, selectedId}) {
  return (
    <li style={selectedId === movie.imdbID ? { backgroundColor: "var(--color-background-100)", color: "var(--color-text)" } : {}} key={movie.imdbID} onClick={() => onSelectMovie(movie.imdbID)}>
        <img src={movie.Poster} alt={`${movie.Title} poster`} />
        <h3>{movie.Title}</h3>
        <div>
          <p>
            <span>🗓</span>
            <span>{movie.Year}</span>
          </p>
        </div>
      </li>
  )
}

function WatchedSummary({watched}) {

  const avgImdbRating = Number(average(watched.map((m) => m.imdbRating)).toFixed(2));
  const avgUserRating = Number(average(watched.map((m) => m.userRating)).toFixed(2));
  const avgRuntime    = Number(average(watched.map((m) => m.runtime)).toFixed(2));

  return (
    <div className="summary">
        <h2>Movies you watched</h2>
        <div>
          <p>
            <span>#️⃣</span>
            <span>{watched.length} movies</span>
          </p>
          <p>
            <span>⭐️</span>
            <span>{avgImdbRating}</span>
          </p>
          <p>
            <span>🌟</span>
            <span>{avgUserRating}</span>
          </p>
          <p>
            <span>⏳</span>
            <span>{avgRuntime} min</span>
          </p>
        </div>
      </div>
  )
}

function WatchedMovieList({watched}) {
  return (
    <ul className="list">
      {watched.map((movie) => (
          <WatchedMovie movie={movie} key={movie.imdbID} />
        
      ))}
    </ul>
  )
}

function WatchedMovie({movie}) {
  return (
    <li key={movie.imdbID}>
    <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>
    </div>
    </li>
  )
}

function Spinner() {
  return <div className="spinner"></div>
}

function ErrorMessage({message}) {
  return <p className="error"> <span> {message} </span> </p>
}

export default function App() {

  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState([]); 
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoding] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
 
  function handleSelectedMovie(id) {
    setSelectedId((selectedId) => (selectedId === id ? null : id));
  }

  useEffect(() => {
    if (!query) return;

    const controller = new AbortController();

    async function fetchMovies() {
      setIsLoding(true);
      setError("");
      try {
        const res = await fetch(
          `http://${backendHost}/search?query=${query}`,
          { signal: controller.signal }
        )
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        const unique = data.filter( (item, index, self) => index === self.findIndex(obj => obj.imdbID === item.imdbID) );
        setMovies(unique);
      } catch (err) {   
        if (err.name !== "AbortError") { console.error(err); setError(err.message); }
      } finally {
        setIsLoding(false);
      }
    }
    fetchMovies();
    return () => controller.abort();
  }, [query])

  return (
    <>
      <NavBar>
        <Search query={query} setQuery={setQuery}/>
        <NumResults movies={movies}/>
      </NavBar>
      <Main movies={movies}>
        <Box>
          {isLoading && <Spinner/>}  
          {!isLoading && !error && <MovieList onSelectMovie={handleSelectedMovie} movies={movies} selectedId={selectedId}/>}
          {error && <ErrorMessage message={error}/>}
        </Box>
        <Box>
            {selectedId ? 
              <MovieCard onSelectMovie={handleSelectedMovie} selectedId={selectedId} watched={watched} setWatched={setWatched}/> 
            : 
            <>
              <WatchedSummary watched={watched} /> 
              <WatchedMovieList watched={watched}/> 
            </>
            }
        </Box>  
      </Main>
    </>
  );
}
