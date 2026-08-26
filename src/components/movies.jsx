import {useState,useEffect,useMemo} from 'react'
import Pagination from './pagination'
import MoviesCart from './moviesCart'
import MovieCardSkeleton from './movieCardSkeleton'
import GenreFilter from './genreFilter'
import SearchBar from './searchBar'
import SortControl from './sortControl'
import { getTrendingMovies, discoverMoviesByGenre, searchMovies } from '../api/tmdb'
import { genreFilters } from '../constants/genre'
import { useAuth } from '../hooks/useAuth'
import { readWatchlist, writeWatchlist } from '../utils/watchlistStorage'

const Movies = () => {
    const{user}=useAuth()
    const[Movies,setMovies]=useState([])
    const[pageNo,setPageNo]=useState(1)
    const[totalPages,setTotalPages]=useState(1)
    const[selectedGenre,setSelectedGenre]=useState('')
    const[searchInput,setSearchInput]=useState('')
    const[activeSearch,setActiveSearch]=useState('')
    const[sortOption,setSortOption]=useState('default')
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
        function fetchMovies(){
            setLoading(true)
            setError(false)
            const request=activeSearch
                ? searchMovies(activeSearch,pageNo)
                : selectedGenre
                    ? discoverMoviesByGenre(selectedGenre,pageNo)
                    : getTrendingMovies(pageNo)
            request
                .then(function(response){
                    if(ignore) return
                    setMovies(response.data.results)
                    setTotalPages(response.data.total_pages)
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
        fetchMovies()
        return ()=>{ ignore=true }
    },[pageNo,selectedGenre,activeSearch,retryKey])
    function handlePrevious(){
        if(pageNo>1){
        setPageNo(pageNo-1)
        }
    }
    function handleNext(){
        if(pageNo<totalPages){
        setPageNo(pageNo+1)
        }
    }
    function handleGenreChange(genreId){
        setSelectedGenre(genreId)
        setSearchInput('')
        setActiveSearch('')
        setSortOption('default')
        setPageNo(1)
    }
    function handleSearch(){
        setActiveSearch(searchInput.trim())
        setPageNo(1)
    }
    function handleClearSearch(){
        setSearchInput('')
        setActiveSearch('')
        setPageNo(1)
    }
    function handleRetry(){
        setRetryKey((key)=>key+1)
    }
    function AddToWatchList(movieObj){
        const updatedWatchList=[...watchLists,movieObj]
        setWatchLists(updatedWatchList)
        writeWatchlist(user,updatedWatchList)
    }
    function removeFromWatch(movieObj){
        let filteredMovie=watchLists.filter((movie)=> movie.id!== movieObj.id)
        setWatchLists(filteredMovie)
        writeWatchlist(user,filteredMovie)
    }
    const sortedMovies=useMemo(()=>{
        if(sortOption==='default') return Movies
        const getRating=(movie)=> typeof movie.vote_average==='number' ? movie.vote_average : 0
        const moviesCopy=[...Movies]
        moviesCopy.sort((a,b)=> sortOption==='desc' ? getRating(b)-getRating(a) : getRating(a)-getRating(b))
        return moviesCopy
    },[Movies,sortOption])
    const selectedGenreName=genreFilters.find((genre)=>String(genre.id)===String(selectedGenre))?.name
    const heading=activeSearch
        ? `Search Results for "${activeSearch}"`
        : selectedGenre
            ? `${selectedGenreName} Movies`
            : 'Trending Movies'
return (
    <div className='mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6'>
        <div className='mb-6 flex flex-col gap-1'>
            <h2 className='text-2xl font-bold text-white sm:text-3xl'>{heading}</h2>
            <p className='text-sm text-zinc-400'>Discover what to watch next.</p>
        </div>
        <div className='mb-8 flex flex-col gap-3 rounded-xl border border-white/10 bg-zinc-900/60 p-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4'>
            <SearchBar query={searchInput} onQueryChange={setSearchInput} onSearch={handleSearch} onClear={handleClearSearch}/>
            <div className='flex flex-wrap gap-3'>
                <GenreFilter selectedGenre={selectedGenre} onChange={handleGenreChange}/>
                <SortControl sortOption={sortOption} onChange={setSortOption}/>
            </div>
        </div>
        {loading &&
            <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'>
                {Array.from({length:10}).map((_,index)=>(
                    <MovieCardSkeleton key={index}/>
                ))}
            </div>
        }
        {!loading && error &&
            <div className='flex flex-col items-center gap-4 rounded-xl border border-white/10 bg-zinc-900/60 p-12 text-center'>
                <div className='text-xl font-semibold text-white'>Something went wrong</div>
                <p className='text-sm text-zinc-400'>We couldn't load the movies. Please try again.</p>
                <button
                    type='button'
                    onClick={handleRetry}
                    className='rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300'
                >
                    Try Again
                </button>
            </div>
        }
        {!loading && !error && sortedMovies.length===0 &&
            <div className='rounded-xl border border-white/10 bg-zinc-900/60 p-12 text-center text-zinc-400'>
                {activeSearch? `No movies found for "${activeSearch}".` : 'No movies found.'}
            </div>
        }
        {!loading && !error && sortedMovies.length>0 &&
        <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'>
        {sortedMovies.map((movieObj)=>{
        return <MoviesCart key={movieObj.id} movieObj={movieObj} AddToWatchList={AddToWatchList} watchLists={watchLists} removeFromWatch={removeFromWatch}/>

        })}
        </div>
        }
        <Pagination handleNext={handleNext} handlePrevious={handlePrevious} pageNo={pageNo} totalPages={totalPages}/>
    </div>
)
}

export default Movies
