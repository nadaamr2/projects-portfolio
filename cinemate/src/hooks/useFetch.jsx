import { useEffect, useState } from "react"
import React from 'react'

export const useFetch = (api) => {
 const [data , setData] = useState([]);
 const url = `https://api.themoviedb.org/3/${api}?api_key=9c17b2bc400257bfaef5447a41c466b9`
 useEffect(() => {
    async function fetchMovies(){
      const response = await fetch(url);
      const json = await response.json();
      setData(json.results)
    }
    fetchMovies();
  }, [url])
    return {data}
   
  
}
