import {useState,useEffect}from 'react'
import {Link} from 'react-router-dom'
import { getTrendingMovies } from '../api/tmdb'

const Banner = () => {
    const[movie,setMovie]=useState(null)
    const[bannerError,setBannerError]=useState(false)
    useEffect(()=>{
        getTrendingMovies(1)
            .then(function(response){
                const latestTrendingMovie=response.data.results[4]
                setMovie(latestTrendingMovie)
            })
            .catch(function(error){
                console.error(error)
                setBannerError(true)
            });

    },[])

    if(bannerError || !movie){
        return (
            <div className='flex h-[45vh] items-center justify-center bg-zinc-900 md:h-[70vh]'>
                <div className='text-sm font-semibold text-zinc-500'>
                    {bannerError ? 'Unable to load featured movie.' : 'Loading featured movie...'}
                </div>
            </div>
        )
    }

    const rating=(movie.vote_average!==null && movie.vote_average!==undefined) ? movie.vote_average.toFixed(1) : 'N/A'
    const releaseYear=movie.release_date ? movie.release_date.slice(0,4) : ''

    return (
        <div
            className='relative flex h-[45vh] items-end bg-zinc-900 bg-cover bg-center md:h-[70vh]'
            style={movie.backdrop_path ? {backgroundImage:`url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`} : undefined}
        >
            <div className='absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent'></div>
            <div className='absolute inset-0 bg-gradient-to-r from-zinc-950/85 via-zinc-950/10 to-transparent'></div>
            <div className='relative w-full px-4 pb-8 sm:px-6 sm:pb-12 md:max-w-2xl md:px-10 md:pb-16'>
                <div className='mb-3 flex flex-wrap items-center gap-3 text-sm font-semibold'>
                    <span className='rounded-md bg-black/50 px-2 py-1 text-amber-400 backdrop-blur-sm'>⭐ {rating}</span>
                    {releaseYear &&
                        <span className='text-zinc-200'>{releaseYear}</span>
                    }
                </div>
                <h1 className='mb-3 text-3xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-4xl md:text-5xl'>
                    {movie.title}
                </h1>
                {movie.overview &&
                    <p className='mb-6 line-clamp-3 max-w-xl text-sm text-zinc-200/90 sm:text-base'>
                        {movie.overview}
                    </p>
                }
                <Link
                    to={`/movie/${movie.id}`}
                    className='inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition-colors duration-150 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300'
                >
                    View Details
                </Link>
            </div>
        </div>
    )
}

export default Banner
