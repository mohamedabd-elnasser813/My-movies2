import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Home from "./components/Home/Home";
import Notfound from "./components/Notfound/Notfound";
import Layout from "./components/Layout/Layout";
import { MovieProvider } from "./context/MovieContext";
import MovieDetails from "./components/MovieDetails/MovieDetails";
import AllMovies from "./components/AllMovies/AllMovies";
import Genres from "./components/Genres/Genres";
import GenreMovies from "./components/GenreMovies/GenreMovies";

let x = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "/allmovies", element: <AllMovies /> },
      { path: "/movie/:id", element: <MovieDetails /> },
      { path: "/genres", element: <Genres /> },
      { path: "/genre/:genreId", element: <GenreMovies /> },
      { path: "*", element: <Notfound /> },
    ],
  },
]);

function App() {
  return (
    <>
      <MovieProvider>
        <RouterProvider router={x}></RouterProvider>
      </MovieProvider>
    </>
  );
}

export default App;
