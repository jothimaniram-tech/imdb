import {useState,useEffect} from 'react'
import {useParams,useNavigate,Link} from 'react-router-dom'
import { getMovieDetails } from '../api/tmdb'
import { useAuth } from '../hooks/useAuth'
import { readWatchlist, writeWatchlist } from '../utils/watchlistStorage'

const MovieDetails = () => {
    const{id}=useParams()
    const navigate=useNavigate()
    const{user}=useAuth()
    const[movie,setMovie]=useState(null)
    const[loading,setLoading]=useState(true)
    const[error,setError]=useState(false)
    const[retryKey,setRetryKey]=useState(0)
    const[watchListUser,setWatchListUser]=useState(user)
    const[watchLists,setWatchLists]=useState(()=>readWatchlist(user))
    if(user!==watchListUser){
        setWatchListUser(user)
        setWatchLists(readWatchlist(user))
    }

    useEffect(()=>{
        let ignore=false
        function fetchMovieDetails(){
            setLoading(true)
            setError(false)
            getMovieDetails(id)
                .then(function(response){
                    if(ignore) return
                    setMovie(response.data)
                })
                .catch(function(err){
                    console.error(err)
                    if(ignore) return
                    setError(true)
                })
                .finally(function(){
                    if(ignore) return
                    setLoading(false)
                });
        }
        fetchMovieDetails()
        return ()=>{ ignore=true }
    },[id,retryKey])

    function doesContainWatchList(movieObject){
        for(let i=0;i<watchLists.length;i++){
            if(movieObject.id==watchLists[i].id){
                return true
            }
        }
        return false;
    }
    function AddToWatchList(movieObj){
        const updatedWatchList=[...watchLists,movieObj]
        setWatchLists(updatedWatchList)
        writeWatchlist(user,updatedWatchList)
    }
    function removeFromWatch(movieObj){
        const filteredMovie=watchLists.filter((m)=> m.id!== movieObj.id)
        setWatchLists(filteredMovie)
        writeWatchlist(user,filteredMovie)
    }
    function handleAddToWatchlistClick(){
        if(!user){
            navigate('/login')
            return
        }
        AddToWatchList(watchListMovie)
    }
    function handleRetry(){
        setRetryKey((key)=>key+1)
    }

    if(loading){
        return (
            <div className='mx-auto max-w-5xl px-4 py-10 sm:px-6'>
                <div className='mb-6 h-9 w-24 animate-pulse rounded-lg bg-zinc-800'></div>
                <div className='mb-8 h-[28vh] w-full animate-pulse rounded-2xl bg-zinc-800 md:h-[45vh]'></div>
                <div className='flex flex-col gap-6 md:flex-row'>
                    <div className='mx-auto h-[300px] w-[200px] shrink-0 animate-pulse rounded-xl bg-zinc-800 md:mx-0'></div>
                    <div className='flex-1 space-y-3'>
                        <div className='h-8 w-2/3 animate-pulse rounded bg-zinc-800'></div>
                        <div className='h-4 w-1/2 animate-pulse rounded bg-zinc-800'></div>
                        <div className='h-24 w-full animate-pulse rounded bg-zinc-800'></div>
                    </div>
                </div>
            </div>
        )
    }
    if(error || !movie){
        return (
            <div className='mx-auto flex max-w-xl flex-col items-center gap-4 px-4 py-24 text-center'>
                <div className='text-2xl font-bold text-white'>Unable to load this movie</div>
                <p className='text-sm text-zinc-400'>The movie you're looking for might not exist, or something went wrong.</p>
                <div className='flex flex-wrap justify-center gap-3'>
                    <button
                        type='button'
                        onClick={handleRetry}
                        className='rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300'
                    >
                        Try Again
                    </button>
                    <Link
                        to={'/'}
                        className='rounded-lg border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-200 transition-colors duration-150 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                    >
                        Go back home
                    </Link>
                </div>
            </div>
        )
    }

    const rating=(movie.vote_average!==null && movie.vote_average!==undefined)
        ? movie.vote_average.toFixed(1)
        : 'N/A'
    const releaseYear=movie.release_date ? movie.release_date.slice(0,4) : 'N/A'
    const genres=(movie.genres && movie.genres.length>0)
        ? movie.genres.map((genre)=>genre.name).join(' • ')
        : 'N/A'
    const runtime=movie.runtime ? `${movie.runtime} min` : 'N/A'
    const watchListMovie={
        ...movie,
        genre_ids: movie.genres ? movie.genres.map((genre)=>genre.id) : (movie.genre_ids||[]),
    }
    const inWatchList=doesContainWatchList(movie)

    return (
        <div className='pb-16'>
            <div className='relative h-[28vh] w-full overflow-hidden bg-zinc-900 md:h-[48vh]'>
                {movie.backdrop_path &&
                    <img
                        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                        alt=''
                        className='h-full w-full object-cover'
                    />
                }
                <div className='absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent'></div>
                <div className='absolute inset-0 bg-gradient-to-r from-zinc-950/70 via-transparent to-transparent'></div>
                <button
                    type='button'
                    onClick={()=>navigate(-1)}
                    className='absolute left-4 top-4 flex items-center gap-2 rounded-lg bg-black/50 px-3 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:bg-black/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:left-6 sm:top-6'
                >
                    <i className='fa-solid fa-arrow-left'></i>
                    Back
                </button>
            </div>

            <div className='mx-auto -mt-20 max-w-5xl px-4 sm:-mt-24 sm:px-6'>
                <div className='flex flex-col gap-6 md:flex-row md:gap-10'>
                    {movie.poster_path &&
                        <img
                            src={`https://image.tmdb.org/t/p/original${movie.poster_path}`}
                            alt={`${movie.title} poster`}
                            className='mx-auto h-[300px] w-[200px] shrink-0 rounded-xl object-cover shadow-2xl shadow-black/60 ring-1 ring-white/10 md:mx-0'
                        />
                    }
                    <div className='flex-1 pt-2 md:pt-24'>
                        <h1 className='text-2xl font-extrabold text-white sm:text-3xl md:text-4xl'>{movie.title}</h1>
                        <div className='mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-zinc-300'>
                            <span className='flex items-center gap-1 rounded-md bg-white/5 px-2 py-1 text-amber-400'>⭐ {rating}</span>
                            <span>📅 {releaseYear}</span>
                            <span>🎭 {genres}</span>
                            <span>⏱️ {runtime}</span>
                        </div>
                        <div className='mt-6'>
                            <h2 className='mb-2 text-lg font-bold text-white'>Overview</h2>
                            <p className='max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base'>
                                {movie.overview || 'No overview available.'}
                            </p>
                        </div>
                        <div className='mt-8'>
                            {inWatchList ?
                                <button
                                    type='button'
                                    onClick={()=>removeFromWatch(movie)}
                                    className='inline-flex items-center gap-2 rounded-lg bg-red-500/90 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300'
                                >
                                    ❌ Remove from Watchlist
                                </button>
                                :
                                <button
                                    type='button'
                                    onClick={handleAddToWatchlistClick}
                                    className='inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300'
                                >
                                    ❤️ Add to Watchlist
                                </button>
                            }
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MovieDetails
