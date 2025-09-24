import React, { useEffect, useState } from "react";

function LatestMovies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const apiKey = "15bb73a68bc1c4e9e2d466978e1cd86a";  // Aapki TMDb API key
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=1`)
      .then(res => res.json())
      .then(data => {
        setMovies(data.results || []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching movies:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading movies...</p>;
  if (!movies || movies.length === 0) return <p>No movies found.</p>;

  return (
    <div>
      <h1>Latest Movies</h1>
      {movies.map(movie => (
        <div key={movie.id} style={{ margin: '20px 0' }}>
          <h3>{movie.title}</h3>
          <img src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`} alt={movie.title} />
        </div>
      ))}
    </div>
  );
}

export default LatestMovies;
