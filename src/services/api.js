const API_KEY="53a007a02bea8d8d31d63f424907497a";
const BASE_URL="https://api.themoviedb.org/3"

export const getPopularMovies=async()=>{
    const response=await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const data=await response.json();
    return data.results;
}

export const searchMovies=async(query)=>{
    const response=await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY} & query=${encodeURIComponent(query)}`);
    const data=response.json();
    return data.results;
}