import fetch from "node-fetch";
import { API_KEY } from "../config/index.js";

export async function searchMovies(query) {
  const response = await fetch(
    `http://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch from OMDb API");
  }

  const data = await response.json();
  if (!data.Search) {
    throw new Error("No results found.");
  }

  return data.Search;
}

export async function searchMovieById(id) {
  const response = await fetch(
    `http://www.omdbapi.com/?apikey=${API_KEY}&i=${encodeURIComponent(id)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch from OMDb API");
  }

  const data = await response.json();

  if (!data) {
    throw new Error("Failted to retrieve movie from API");
  }

  return data;

}