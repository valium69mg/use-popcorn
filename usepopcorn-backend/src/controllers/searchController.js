import { searchMovies, searchMovieById } from "../services/omdbService.js";
import { getCache, setCache } from "../services/cache.js";

export async function handleSearch(req, res) {
  const { query } = req.query;
  if (!query) return res.status(400).json({ error: "Missing query parameter" });

  try {
    const cached = await getCache(query);
    if (cached) {
      return res.json(JSON.parse(cached));
    }

    const movies = await searchMovies(query);

    await setCache(query, movies);

    res.json(movies);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}

export async function handleSearchById(req, res) {
  const { i } = req.query;   

  if (!i) return res.status(400).json({ error: "Missing i parameter" });

  try {
    const cached = await getCache(i);

    if (cached) {
      return res.json(JSON.parse(cached));
    }

    const movie = await searchMovieById(i);  
    
    await setCache(i, movie);

    res.json(movie);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
