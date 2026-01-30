import { useEffect, useState } from "react";
import StarRating from "./StarRating";

const backendHost = import.meta.env.VITE_BACKEND_HOST;

function parseToWatched(movie, userRating) {
  return {
    imdbID: movie.imdbID,
    Title: movie.Title,
    Year: movie.Year,
    Poster: movie.Poster,
    runtime: Number(movie.Runtime.replace(" min", "")), 
    imdbRating: Number(movie.imdbRating),             
    userRating,                                     
  };
}


export default function MovieCard({ selectedId, watched, setWatched, addToList }) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let controller = new AbortController();

    async function fetchMovie() {
      if (!selectedId) return;
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `http://${backendHost}/search/by-id?i=${selectedId}`,
          { signal: controller.signal }
        );
        const data = await res.json();
        if (data.error) throw new Error(data.error);
        setMovie(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    }

    fetchMovie();
    return () => controller.abort();
  }, [selectedId]);

  if (loading) return <p className="text-[var(--color-text)]">Loading...</p>;
  if (error) return <p className="text-[var(--color-red)]">Error: {error}</p>;
  if (!movie) return null;

  const watchedMovie = watched?.find((m) => m.imdbID === selectedId); 
  const userRating = watchedMovie ? watchedMovie.userRating : null;

return (
  <div className="flex flex-col gap-4 justify-center w-full rounded-lg shadow-lg overflow-hidden">
    {/* Top Section: lighter gray background */}
    <div
      className="flex gap-8 p-8"
      style={{ backgroundColor: "var(--color-background-100)", color: "var(--color-text)" }}
    >
      {/* Poster */}
      <img
        src={movie.Poster}
        alt={movie.Title}
        className="w-56 h-80 object-cover rounded-md"
      />

      {/* Info */}
      <div className="flex flex-col gap-8 justify-center  space-y-5">
        <h2 className="text-4xl font-bold text-[var(--color-primary-light)]">
          {movie.Title}
        </h2>
        <p className="text-2xl text-[var(--color-text-dark)]">
          {movie.Released} • {movie.Runtime}
        </p>
        <p className="text-2xl text-[var(--color-text-dark)]">
          Genre: {movie.Genre}
        </p>
        <p className="text-2xl text-[var(--color-text-dark)]">
          ⭐ {movie.imdbRating} / 10 IMDb
        </p>
      </div>
    </div>

    {/* Bottom Section: dark box background */}
    <div
      className="flex flex-col gap-2 justify-start"
      style={{ backgroundColor: "var(--color-background-500)", color: "var(--color-text)", paddingLeft: "1rem", paddingBottom: "1rem" }}
    >

      {/* Plot */}
      <div className="space-y-3">
        <h3 className="text-3xl font-semibold text-[var(--color-primary-light)]">
          Description
        </h3>
        <p className="text-2xl leading-relaxed">{movie.Plot}</p>
      </div>

      {/* Starring */}
      <div className="space-y-3">
        <h3 className="text-2xl font-semibold text-[var(--color-primary-light)]">
          Starring
        </h3>
        <p className="text-2xl text">{movie.Actors}</p>
      </div>

      {/* Director */}
      <div className="space-y-3">
        <h3 className="text-2xl font-semibold text-[var(--color-primary-light)]">
          Directed By
        </h3>
        <p className="text-2xl">{movie.Director}</p>
      </div>

            {/* User Rating */}
      <div className="space-y-4">
        <h3 className="text-2xl font-semibold text-[var(--color-primary-light)]">
          Your Rating
        </h3>
          <StarRating
            maxRating={10}
            color="#FCC419"
            size="32"
            className="flex items-center gap-4"
            messages={["Terrible", "Bad", "Okay", "Good", "Amazing"]}
            defaultRating={userRating || 0}
            setExternalRating={(rating) => {
              const newWatchedMovie = parseToWatched(movie, rating);
              setWatched((prev) => {
                const exists = prev.find((m) => m.imdbID === movie.imdbID);
                if (exists) {
                  return prev.map((m) =>
                    m.imdbID === movie.imdbID ? newWatchedMovie : m
                  );
                } else {
                  return [...prev, newWatchedMovie];
                }
              });
            }}
            onClick={(() => addToList(watchedMovie, userRating))}
          />
      </div>
    </div>
  </div>
);

}
