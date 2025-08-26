import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [popularMovies, setPopularMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [movie, setMovie] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const API_KEY = "ceedc6383f1e9116e3bd917ad53b1649";

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const popRes = await axios.get(
          `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
        );
        const upcRes = await axios.get(
          `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`
        );

        setPopularMovies(popRes.data.results);
        setUpcomingMovies(upcRes.data.results);
      } catch (error) {
        console.error("Error fetching popular and upcoming movies:", error);
      }
    };

    fetchMovies();
  }, []);

  const fetchMovieDetails = async (id) => {
    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=en-US`
      );
      setMovie(res.data); // تحديث الـ context مع تفاصيل الفيلم
    } catch (error) {
      console.error("Error fetching movie details:", error);
    }
  };

  const fetchSimilarMovies = async (id) => {
    try {
      const res = await axios.get(
        `https://api.themoviedb.org/3/movie/${id}/similar?api_key=${API_KEY}&language=en-US`
      );
      setSimilarMovies(res.data.results);
    } catch (error) {
      console.error("Error fetching similar movies:", error);
    }
  };

  const updateMovieData = (id) => {
    fetchMovieDetails(id);
    fetchSimilarMovies(id);
  };

  return (
    <MovieContext.Provider
      value={{
        popularMovies,
        upcomingMovies,
        movie,
        similarMovies,
        setMovie,
        updateMovieData,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
};
