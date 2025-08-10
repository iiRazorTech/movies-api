import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';



const Home = () => {
  const [sortOrder, setSortOrder] = useState("");
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(6);
  const [hasSearched, setHasSearched] = useState(false);

  async function getMovies() {
    const { data } = await axios.get(
      `https://www.omdbapi.com/?s=${searchTerm}&apikey=1fb66a7f`
    );
    if (data.Search) {
      setMovies(data.Search);
      setVisibleCount(6);
      setHasSearched(true);
    } else {
      setMovies([]);
      toast.error("Sorry, no results, try again!")
    }
  }

  useEffect(() => {
   if (searchTerm) getMovies();
  }, []);

  useEffect(() => {
    if (sortOrder && movies.length > 0) {
      const sorted = [...movies].sort((a, b) => {
        const yearA = parseInt(a.Year);
        const yearB = parseInt(b.Year);
        return sortOrder === "newest" ? yearB - yearA : yearA - yearB;
      });
      setMovies(sorted);
    }
  }, [sortOrder]);

  return (
    <>
      <nav id="nav"></nav>
      <div className="movie__search--container">
        <div className="movie__search--form-row">
          <h2 className="movie__label fade-in-left">Search Results:</h2>
          <h1 className="movie__search--label fade-in-left">Search</h1>
          <input
            type="text"
            className="movie-input fade-in-left"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
             if (e.key === "Enter") {
              getMovies();
             }
            }}
          />
          <button
            className="search_btn click fade-in-right"
            onClick={getMovies}
          >
            Search
          </button>
          <div className="sort__filter">
            <select
              name="movieSort"
              className="movie__sort fade-in-right"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option disabled value="">
                Sort By Year
              </option>
              <option value="newest">Newest to Oldest</option>
              <option value="oldest">Oldest to Newest</option>
            </select>
          </div>
        </div>

        <div className="movie__result--container">
          {movies.length > 0 ? (
            movies.slice(0, visibleCount).map((movie) => (
              <div key={movie.imdbID} className="movie__result">
                <h3>{movie.Title}</h3>
                <p>{movie.Year}</p>
                <Link to={`/movie/${movie.imdbID}`}>
                  <img
                    className="movie__img"
                    src={movie.Poster}
                    alt={`${movie.Title} poster`}
                  />
                </Link>
              </div>
            ))
          ) : hasSearched ? (
            <p>No Movies Found</p>
          ) : null}
        </div>
      </div>
      {visibleCount < movies.length && (
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <button
            className="search_btn click"
            onClick={() => setVisibleCount((prev) => prev + 4)}
          >
            Load More
          </button>
        </div>
      )}
      <ToastContainer position="top-right" autoClose={4000} theme="dark" />
    </>
  );
};

export default Home;
