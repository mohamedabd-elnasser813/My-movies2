import { Link, useParams } from "react-router-dom";
import { useContext, useEffect } from "react";
import { MovieContext } from "../../context/MovieContext";

const MovieDetails = () => {
  const { id } = useParams();
  const { movie, similarMovies, updateMovieData } = useContext(MovieContext);

  useEffect(() => {
    if (id) {
      updateMovieData(id);
    }
  }, [id, updateMovieData]);

  if (!movie) {
    return <div className="text-white p-10 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div
        className="relative bg-cover bg-center min-h-screen"
        style={{
          backgroundImage: movie.backdrop_path
            ? `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
            : "url(/path/to/default-image.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>

        <div className="relative container mx-auto px-4 py-8 flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-10 h-full">
          <div className="w-full md:w-1/3 lg:w-1/4 flex-shrink-0">
            <div className="relative">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full rounded-lg shadow-lg transform transition duration-300 hover:scale-105"
              />
              <div className="absolute top-2 right-2 bg-yellow-400 text-black text-sm font-bold rounded-full w-10 h-10 flex items-center justify-center">
                {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
              </div>
            </div>
          </div>

          <div className="w-full md:w-2/3 text-center md:text-left">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              {movie.title}
              <span className="text-gray-400 text-xl md:text-2xl">
                ({new Date(movie.release_date).getFullYear()})
              </span>
            </h1>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4 text-gray-300">
              <span>{movie.release_date}</span>
              <span>•</span>
              <span>{movie.genres?.map((genre) => genre.name).join(", ")}</span>
              <span>•</span>
              <span>
                {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
              </span>
            </div>
            <p className="text-gray-200 text-base md:text-lg leading-relaxed mb-6 max-w-2xl">
              {movie.overview}
            </p>
            <button className="bg-red-600 px-6 py-3 rounded-full text-white font-semibold transition-colors duration-300 hover:bg-red-700">
              Watch Now
            </button>
          </div>
        </div>
      </div>
      {similarMovies.length > 0 && (
        <div className="mt-10 w-[90%] mx-auto pb-5">
          <h2 className="text-2xl font-bold text-white mb-6">Similar Movies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {similarMovies?.map((movie) => (
              <div
                key={movie.id}
                className="bg-gray-800 rounded overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <img
                  src={
                    movie.poster_path
                      ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                      : "https://i.ibb.co/jkS0m8B/film-placeholder.jpg"
                  }
                  alt={movie.title}
                  className="w-full h-[300px] object-cover"
                />
                <div className="p-3 flex flex-col items-center justify-between gap-2">
                  <h3 className="text-white text-sm font-semibold text-center line-clamp-2 h-16">
                    {movie.title}
                  </h3>
                  <Link
                    to={`/movie/${movie.id}`}
                    className="bg-red-600 w-full text-center px-4 py-2 mt-2 rounded-full text-white text-sm font-medium transition duration-300 hover:bg-red-700"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
