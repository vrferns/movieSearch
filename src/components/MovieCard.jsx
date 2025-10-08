import React from "react";

function MovieCard({ allMoviesData, loading }) {
  return (
    <div>
      <div className="main flex flex-wrap px-4 lg:px-10">
        {allMoviesData.map((item, index) => {
          const { Poster, Title, Year } = item;
          return (
            <div className="child p-2 lg:w-1/4 w-full">
              <div className="sub_child bg-black p-3 rounded-2xl">
                <img className="w-full rounded-lg mb-2" src={Poster} alt="picture" />
                <h2 className="text-white text-xl font-bold">{Title}</h2>
                <h2 className="text-white text-lg mb-2">Year:{Year} </h2>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MovieCard;
