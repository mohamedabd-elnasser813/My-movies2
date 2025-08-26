import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Genres = () => {
  const [genres, setGenres] = useState([]);
  const API_KEY = "ceedc6383f1e9116e3bd917ad53b1649";

  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const res = await axios.get(
          `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}&language=en-US`
        );
        setGenres(res.data.genres);
      } catch (error) {
        console.error("Error fetching genres:", error);
      }
    };

    fetchGenres();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-10">
      <h1 className="text-3xl font-bold mb-6">Genres</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {genres?.map((genre) => (
          <div key={genre.id} className="bg-gray-800 rounded p-4 text-center ">
            <Link
              to={`/genre/${genre.id}`}
              className="text-white font-semibold text-lg "
            >
              {genre.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Genres;
