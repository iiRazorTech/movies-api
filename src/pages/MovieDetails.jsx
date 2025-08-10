import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MovieDetails = () => {

  const { id } = useParams();
  const [movie, setMovie] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {

    async function fetchMovie() {
      const { data } = await axios.get(`https://www.omdbapi.com/?i=${id}&apikey=1fb66a7f`)
      setMovie(data)
    }
    fetchMovie();
  }, [id])

  return (
    <div className="movie__details--container">
      <button 
        onClick={() => navigate(-1)}
        style={{
          background: "none",
          border: "none",
          fontSize: "24px",
          cursor: "pointer",
          marginBottom: "10px"
        }}
      >
        ← Back
      </button>

      <div className='movie__info'>
      <h1>{movie.Title}</h1>
      <p><strong>Year:</strong> {movie.Year}</p>
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Director:</strong> {movie.Director}</p>
      <p><strong>Plot:</strong> {movie.Plot}</p>
      <img className='movie__poster' src={movie.Poster} alt={movie.Title} />
      </div>
    </div>
  );
};

export default MovieDetails