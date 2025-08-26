import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AllMovies() {
  const [popularMovies, setPopularMovies] = useState([]);
  const [topRatedMovies, setTopRatedMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "ceedc6383f1e9116e3bd917ad53b1649";

  const fetchMovies = async () => {
    try {
      setLoading(true);
      const popularRes = await axios.get(
        `https://api.themoviedb.org/3/movie/popular`,
        {
          params: { api_key: API_KEY },
        }
      );
      const topRatedRes = await axios.get(
        `https://api.themoviedb.org/3/movie/top_rated`,
        {
          params: { api_key: API_KEY },
        }
      );
      const upcomingRes = await axios.get(
        `https://api.themoviedb.org/3/movie/upcoming`,
        {
          params: { api_key: API_KEY },
        }
      );
      setPopularMovies(popularRes.data.results);
      setTopRatedMovies(topRatedRes.data.results);
      setUpcomingMovies(upcomingRes.data.results);
      setLoading(false);
    } catch (error) {
      setError("Error fetching movies");
      setLoading(false);
    }
  };

  const searchMovies = async (query) => {
    if (query.trim() === "") {
      setSearchResults([]);
      return;
    }
    try {
      const searchRes = await axios.get(
        `https://api.themoviedb.org/3/search/movie`,
        {
          params: { api_key: API_KEY, query },
        }
      );
      setSearchResults(searchRes.data.results);
    } catch (error) {
      setError("Error searching movies");
    }
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    searchMovies(query);
  };

  useEffect(() => {
    fetchMovies();
  }, [API_KEY]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-900 text-white">
        <div className="text-2xl">Loading...</div>
      </div>
    );
  }

  if (error) {
    return <div className="text-white p-10 text-center">Error: {error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-center">All Movies</h1>

        <div className="flex justify-center mb-8">
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-1/2 px-4 py-2 rounded-lg bg-gray-800 text-white border-2"
            placeholder="Search for a movie..."
          />
        </div>

        {searchQuery && (
          <section className="w-[95%] mx-auto mb-12">
            <h2 className="text-3xl font-semibold mb-6 text-center">
              Search Results
            </h2>
            <div className="flex flex-wrap justify-center gap-8">
              {searchResults.length > 0 ? (
                searchResults.map((movie) => (
                  <div
                    key={movie.id}
                    className="relative bg-gray-800 p-4 rounded-lg shadow-lg w-full md:w-1/2 lg:w-1/3 xl:w-1/4 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  >
                    <div className="absolute top-2 right-2 bg-yellow-400 text-black text-sm font-bold rounded-full w-12 h-12 flex items-center justify-center shadow-md">
                      {movie.vote_average
                        ? movie.vote_average.toFixed(1)
                        : "N/A"}
                    </div>

                    <img
                      src={
                        movie.poster_path
                          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                          : "https://i.ibb.co/jkS0m8B/film-placeholder.jpg"
                      }
                      alt={movie.title}
                      className="w-full h-80 object-cover rounded-lg mb-4"
                    />
                    <h3 className="text-xl font-semibold mb-2 text-center h-16">
                      {movie.title}
                    </h3>

                    <Link
                      to={`/movie/${movie.id}`}
                      className="mt-4 bg-red-600 text-white py-2 px-6 rounded-full font-semibold transition-colors duration-300 hover:bg-red-700 mx-auto block text-center"
                    >
                      View Details
                    </Link>
                  </div>
                ))
              ) : (
                <p className="text-white text-center">No results found</p>
              )}
            </div>
          </section>
        )}

        <section className="w-[95%] mx-auto mb-12">
          <h2 className="text-3xl font-semibold mb-6 text-center">
            Popular Movies
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {popularMovies.map((movie) => (
              <div
                key={movie.id}
                className="relative bg-gray-800 p-4 rounded-lg shadow-lg w-full md:w-1/2 lg:w-1/3 xl:w-1/4 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="absolute top-2 right-2 bg-yellow-400 text-black text-sm font-bold rounded-full w-12 h-12 flex items-center justify-center shadow-md">
                  {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
                </div>

                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : "https://i.ibb.co/jkS0m8B/film-placeholder.jpg"
                  }
                  alt={movie.title}
                  className="w-full h-80 object-cover rounded-lg mb-4 "
                />
                <h3 className="text-xl font-semibold mb-2 text-center h-16">
                  {movie.title}
                </h3>

                <Link
                  to={`/movie/${movie.id}`}
                  className="mt-4 bg-red-600 text-white py-2 px-6 rounded-full font-semibold transition-colors duration-300 hover:bg-red-700 mx-auto block text-center"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="w-[95%] mx-auto mb-12">
          <h2 className="text-3xl font-semibold mb-6 text-center">
            Top Rated Movies
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {topRatedMovies.map((movie) => (
              <div
                key={movie.id}
                className="relative bg-gray-800 p-4 rounded-lg shadow-lg w-full md:w-1/2 lg:w-1/3 xl:w-1/4 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="absolute top-2 right-2 bg-yellow-400 text-black text-sm font-bold rounded-full w-12 h-12 flex items-center justify-center shadow-md">
                  {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
                </div>

                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : "https://i.ibb.co/jkS0m8B/film-placeholder.jpg"
                  }
                  alt={movie.title}
                  className="w-full h-80 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold mb-2 text-center h-16">
                  {movie.title}
                </h3>
                <Link
                  to={`/movie/${movie.id}`}
                  className="mt-4 bg-red-600 text-white py-2 px-6 rounded-full font-semibold transition-colors duration-300 hover:bg-red-700 mx-auto block text-center"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="w-[95%] mx-auto mb-12">
          <h2 className="text-3xl font-semibold mb-6 text-center">
            Upcoming Movies
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {upcomingMovies.map((movie) => (
              <div
                key={movie.id}
                className="relative bg-gray-800 p-4 rounded-lg shadow-lg w-full md:w-1/2 lg:w-1/3 xl:w-1/4 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <div className="absolute top-2 right-2 bg-yellow-400 text-black text-sm font-bold rounded-full w-12 h-12 flex items-center justify-center shadow-md">
                  {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
                </div>

                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : "https://i.ibb.co/jkS0m8B/film-placeholder.jpg"
                  }
                  alt={movie.title}
                  className="w-full h-80 object-cover rounded-lg mb-4"
                />
                <h3 className="text-xl font-semibold mb-2 text-center h-16">
                  {movie.title}
                </h3>
                <Link
                  to={`/movie/${movie.id}`}
                  className="mt-4 bg-red-600 text-white py-2 px-6 rounded-full font-semibold transition-colors duration-300 hover:bg-red-700 mx-auto block text-center"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
