import { useState, useEffect } from "react";
import Modal from "./modal";

const MovieList = () => {
    const [movies, setMovies] = useState(new Array());

    const options = {
    method: 'GET',
    headers: {
        accept: 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`
    }
    };

    const fetchingData = async() => {
        const response = await fetch('https://api.themoviedb.org/3/movie/popular', options);
        if (response.ok) {
            const data = await response.json();
            setMovies(data.results.slice(0, 10));
        } else {
            throw new Error("Error fetching data");
        }
    }

    useEffect(() => {
        fetchingData();
    }, []);

    return (
        <div className="scrollbar-hide overflow-x-auto mb-10">
            <div className="flex flex-row gap-5 min-w-max">
                {movies.map((movie, index) => (
                    <Modal movie={movie} key={index} index={index} />
                ))}
            </div>
        </div>
    )
}

export default MovieList;