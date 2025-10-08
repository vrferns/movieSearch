import { useState } from "react";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";


function App() {
  const [allMoviesData,setAllMovieData] = useState([]);
  const [searchMovie, setSearchMovie] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchMovieData = async () =>{
    try {
      setLoading(true);
      const res = await fetch(`http://www.omdbapi.com/?s=${searchMovie}&apikey=204c4cfa`);
      const data = await res.json();
      setAllMovieData(data.Search);
      console.log(data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  }

  return (
    <div>
      <Navbar />
      <div className="bg">
        <SearchBar searchMovie={searchMovie} setSearchMovie={setSearchMovie} fetchMovieData={fetchMovieData} />
        <MovieCard allMoviesData={allMoviesData} loading={loading} />
      </div>
    </div>
  );
}

export default App;
