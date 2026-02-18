import React from 'react'
import { Link } from 'react-router-dom';

export const NetflixMovies = () => {
    var movies = [
        {movieID: 1,moviename: "raid"},
        {movieID: 2,moviename: "raid"},
        {movieID: 3,moviename: "kill"},
    ];
  return (
   <div style={{textAlign:"center"}}>
        <h1>NetflixMovies</h1>
        {
            movies.map((movie)=>{
                return<li>
                    <Link to={`/watch/${movie.moviename}`}>{movie.moviename}</Link>
                </li>
            })
        }
    </div>
  )
}
