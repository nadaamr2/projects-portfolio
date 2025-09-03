import {Routes , Route} from "react-router-dom";
import { MovieList, MovieDetails, Search, PageNotFound } from "../pages";


export const AllRoutes = () => {
  return (
    <div className="dark:bg-slate-800">
     <Routes>
        <Route path="" element={<MovieList api="movie/now_playing" />}></Route>
        <Route path="movie/:id" element={<MovieDetails/>}></Route>
        <Route path="movies/popular" element={<MovieList api="movie/popular" />}></Route>
        <Route path="movies/top" element={<MovieList api="movie/top_rated"/>}></Route>
        <Route path="movies/upcoming" element={<MovieList api="movie/upcoming"/>}></Route>
        <Route path="search" element={<MovieList/>}></Route>
        <Route path="*" element={<PageNotFound/>}></Route>
     </Routes>
    </div>
  )
}
