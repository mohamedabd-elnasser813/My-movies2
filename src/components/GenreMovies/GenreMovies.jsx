import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

const GenreMovies = () => {
  const { genreId } = useParams();
  const [genreMovies, setGenreMovies] = useState([]);
  const API_KEY = "ceedc6383f1e9116e3bd917ad53b1649";

  useEffect(() => {
    const fetchGenreMovies = async () => {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`
        );
        setGenreMovies(res.data.results);
      } catch (error) {
        console.error("Error fetching genre movies:", error);
      }
    };

    if (genreId) {
      fetchGenreMovies();
    }
  }, [genreId]);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-3xl font-bold mb-6">Movies in this Genre</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {genreMovies.map((movie) => (
          <div
            key={movie.id}
            className="bg-gray-800 rounded overflow-hidden shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg"
          >
            <div className="relative">
              <img
                src={
                  movie.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                    : "https://i.ibb.co/jkS0m8B/film-placeholder.jpg"
                }
                alt={movie.title}
                className="w-full h-[300px] object-cover"
              />
              <div className="absolute top-2 right-2 bg-yellow-400 text-black text-sm font-bold rounded-full w-10 h-10 flex items-center justify-center shadow-md">
                {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
              </div>
            </div>

            <div className="p-3 flex flex-col items-center">
              <h3 className="text-white text-sm font-semibold text-center line-clamp-2 h-10 mb-3">
                {movie.title}
              </h3>
              <Link
                to={`/movie/${movie.id}`}
                className="bg-red-600 px-6 py-2 rounded-3xl text-white text-center transition-all duration-300 ease-in-out hover:bg-red-700 hover:scale-105 hover:shadow-lg w-full"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GenreMovies;
