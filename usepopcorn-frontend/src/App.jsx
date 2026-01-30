import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import "./index.css";
import useLocalStorageState from "./UseLocalStorage";

const backendHost = import.meta.env.VITE_BACKEND_HOST;

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

function NavBar({ children }) {
  return (
    <nav className="nav-bar">
      <Logo />
      {children}
    </nav>
  );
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

function NumResults({ movies }) {
  return (
    <p className="num-results">
      Found <strong>{movies?.length ?? 0}</strong> results
    </p>
  );
}

function Logo() {
  return (
    <div className="logo">
      <span role="img">🍿</span>
      <h1>usePopcorn</h1>
    </div>
  );
}

function Main({ children }) {
  return <main className="main">{children}</main>;
}

function Box({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? "–" : "+"}
      </button>
      {isOpen && children}
    </div>
  );
}

function MovieList({ movies, onSelectMovie, selectedId }) {
  return (
    <ul className="list">
      {movies?.map((movie) => (
        <Movie
          onSelectMovie={onSelectMovie}
          selectedId={selectedId}
          movie={movie}
          key={movie.imdbID}
        />
      ))}
    </ul>
  );
}

function Movie({ movie, onSelectMovie, selectedId }) {
  return (
    <li
      style={
        selectedId === movie.imdbID
          ? {
              backgroundColor: "var(--color-background-100)",
              color: "var(--color-text)",
            }
          : {}
      }
      key={movie.imdbID}
      onClick={() => onSelectMovie(movie.imdbID)}
    >
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}

function WatchedSummary({ watched }) {
  const avgImdbRating = Number(
    average(watched.map((m) => m.imdbRating)).toFixed(2),
  );
  const avgUserRating = Number(
    average(watched.map((m) => m.userRating)).toFixed(2),
  );
  const avgRuntime = Number(average(watched.map((m) => m.runtime)).toFixed(2));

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
  );
}

function WatchedMovieList({ watched }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovie movie={movie} key={movie.imdbID} />
      ))}
    </ul>
  );
}

function WatchedMovie({ movie }) {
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
  );
}

function Spinner() {
  return <div className="spinner"></div>;
}

function ErrorMessage({ message }) {
  return (
    <p className="error">
      {" "}
      <span> {message} </span>{" "}
    </p>
  );
}


export default function App() {
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useLocalStorageState('watched', [])
  const [ui, setUi] = useState({
    query: "",
    error: "",
    isLoading: false,
    selectedId: null,
  });

  function handleSelectedMovie(id) {
    setUi((prev) => ({
      ...prev,
      selectedId: prev.selectedId === id ? null : id,
    }));
  }

  function addToList(watchedMovie, userRating) {
    if (!watchedMovie || !userRating) return;

    const newMovie = {
      imdbID: watchedMovie.imdbID,
      imdbRating: watchedMovie.imdbRating,
      userRating,
      runtime: watchedMovie.runtime,
    };

    setWatched((prevWatched) => {
      const index = prevWatched.findIndex(
        (m) => m.imdbID === watchedMovie.imdbID,
      );
      if (index !== -1) {
        const updated = [...prevWatched];
        updated[index] = newMovie;
        return updated;
      } else {
        return [...prevWatched, newMovie];
      }
    });
  }

  useEffect(() => {
    if (!ui.query) return;

    const controller = new AbortController();

    async function fetchMovies() {
      setUi((prev) => ({ ...prev, isLoading: true, error: "" }));
      try {
        const res = await fetch(
          `http://${backendHost}/search?query=${ui.query}`,
          { signal: controller.signal },
        );
        const data = await res.json();
        if (data.error) throw new Error(data.error);

        const unique = data.filter(
          (item, index, self) =>
            index === self.findIndex((obj) => obj.imdbID === item.imdbID),
        );
        setMovies(unique);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
          setUi((prev) => ({ ...prev, error: err.message }));
        }
      } finally {
        setUi((prev) => ({ ...prev, isLoading: false }));
      }
    }

    fetchMovies();
    return () => controller.abort();
  }, [ui.query]);

  return (
    <>
      <NavBar>
        <Search
          query={ui.query}
          setQuery={(q) => setUi((prev) => ({ ...prev, query: q }))}
        />
        <NumResults movies={movies} />
      </NavBar>
      <Main movies={movies}>
        <Box>
          {ui.isLoading && <Spinner />}
          {!ui.isLoading && !ui.error && (
            <MovieList
              onSelectMovie={handleSelectedMovie}
              movies={movies}
              selectedId={ui.selectedId}
            />
          )}
          {ui.error && <ErrorMessage message={ui.error} />}
        </Box>
        <Box>
          {ui.selectedId ? (
            <MovieCard
              onSelectMovie={handleSelectedMovie}
              selectedId={ui.selectedId}
              watched={watched}
              setWatched={setWatched}
              addToList={addToList}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <WatchedMovieList watched={watched} />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}
