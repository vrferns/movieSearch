import React from 'react'

function SearchBar({searchMovie,setSearchMovie,fetchMovieData}) {
  return (
    <div className='main flex justify-center py-5'>
        <input type="text" placeholder='Search' value={searchMovie}
        onChange={(e)=>setSearchMovie(e.target.value)}
        className='rounded-l-xl w-80 bg-gray-200 placeholder-gray-400 px-2 py-2 outline-none border-2 border-gray-500 text-black'/>
        <button onClick={fetchMovieData}
        className='bg-black shadow-md px-4 text-white rounded-r-xl border-b-2 border-t-2 border-r-2 border-gray-500'>
            SearchBar 
        </button>
      
    </div>
  )
}

export default SearchBar

