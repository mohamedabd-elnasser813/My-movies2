import { useContext, useEffect, useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { MovieContext } from "../../context/MovieContext";
import { Link } from "react-router-dom";

const Home = () => {
  const { popularMovies, upcomingMovies } = useContext(MovieContext);
  const [loading, setLoading] = useState(true);

  // const settings = {
  //   dots: true,
  //   infinite: true,
  //   arrows: false,
  //   autoplay: true,
  //   speed: 500,
  //   slidesToShow: 5,
  //   slidesToScroll: 3,
  //   responsive: [
  //     { breakpoint: 1024, settings: { slidesToShow: 4 } },
  //     { breakpoint: 768, settings: { slidesToShow: 2 } },
  //     { breakpoint: 480, settings: { slidesToShow: 1 } },
  //   ],
  //   customPaging: (i) => (
  //     <div
  //       style={{
  //         width: "10px",
  //         height: "10px",
  //         borderRadius: "50%",
  //         backgroundColor: "white",
  //         margin: "10px 50px",
  //       }}
  //     />
  //   ),
  // };

  const settings = {
    dots: true,
    infinite: true,
    arrows: false,
    autoplay: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 3,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
    customPaging: (i) => (
      <div
        style={{
          width: "10px",
          height: "10px",
          borderRadius: "50%",
          backgroundColor: "white",
          margin: "50px 10px",
        }}
      />
    ),
    appendDots: (dots) => (
      <div
        style={{
          position: "absolute",
          bottom: "10px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <ul style={{ display: "flex" }}>{dots}</ul>
      </div>
    ),
  };

  const bannerMovie = popularMovies[0];

  useEffect(() => {
    if (popularMovies.length > 0 && upcomingMovies.length > 0) {
      setLoading(false);
    }
  }, [popularMovies, upcomingMovies]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="spinner-border animate-spin h-16 w-16 border-t-4 border-red-600 rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {bannerMovie && (
        <div
          className="relative h-[500px] w-full bg-cover bg-center text-white mb-10"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${bannerMovie.backdrop_path})`,
          }}
        >
          <div className="absolute inset-0 "></div>
          <div className="relative z-10 p-10">
            <h1 className="text-4xl font-bold">{bannerMovie.title}</h1>
            <p className="mt-4 max-w-xl">
              {bannerMovie.overview.slice(0, 150)}...
            </p>
            <button className="mt-6 px-4 py-2 bg-red-600 rounded">
              Watch Now
            </button>
          </div>
        </div>
      )}
      <section className="p-6 w-[80%] mx-auto">
        <h2 className="text-3xl font-bold mb-4">Trending Movies</h2>
        <Slider {...settings}>
          {popularMovies.map((movie) => (
            <div key={movie.id} className="px-2">
              <div className="flex flex-col rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <div className="relative">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-[300px] object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-yellow-400 text-black text-sm font-bold rounded-full w-10 h-10 flex items-center justify-center">
                    {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
                  </div>
                </div>
                <div className="p-2 text-center h-16">{movie.title}</div>
                <Link
                  to={`/movie/${movie.id}`}
                  className="bg-red-600 px-3 py-2 rounded-3xl text-white text-center mb-3"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </Slider>
      </section>
      <section className="p-6 w-[80%] mx-auto pb-10">
        <h2 className="text-3xl font-bold mb-4">Upcoming Movies</h2>
        <Slider {...settings}>
          {upcomingMovies.map((movie) => (
            <div key={movie.id} className="px-2">
              <div className="flex flex-col rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg">
                <div className="relative">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-[300px] object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-yellow-400 text-black text-sm font-bold rounded-full w-10 h-10 flex items-center justify-center">
                    {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
                  </div>
                </div>
                <div className="p-2 text-center h-16">{movie.title}</div>
                <Link
                  to={`/movie/${movie.id}`}
                  className="bg-red-600 px-3 py-2 rounded-3xl text-white text-center mb-3"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </Slider>
      </section>
    </div>
  );
};

export default Home;
