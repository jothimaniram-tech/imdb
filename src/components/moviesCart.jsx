import {useNavigate} from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const MoviesCart = (props) => {
    const{movieObj,AddToWatchList,watchLists,removeFromWatch}=props;
    const navigate=useNavigate()
    const{user}=useAuth()
    function doesContainWatchList(movieObject){
        for(let i=0;i<watchLists.length;i++){
            if(movieObject.id==watchLists[i].id){
                return true
            }
        }
        return false;
    }
    const rating = (movieObj.vote_average !== null && movieObj.vote_average !== undefined)
        ? movieObj.vote_average.toFixed(1)
        : "N/A";
    const releaseYear = movieObj.release_date ? movieObj.release_date.slice(0,4) : ''
    const inWatchList = doesContainWatchList(movieObj)

    function goToDetails(){
        navigate(`/movie/${movieObj.id}`)
    }
    function handleCardKeyDown(e){
        if(e.key==='Enter' || e.key===' '){
            e.preventDefault()
            goToDetails()
        }
    }
    function handleWatchlistClick(e){
        e.stopPropagation()
        if(!user){
            navigate('/login')
            return
        }
        if(inWatchList){
            removeFromWatch(movieObj)
        }else{
            AddToWatchList(movieObj)
        }
    }

return(
    <div
        className='group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-lg shadow-black/30 transition-all duration-200 ease-out cursor-pointer hover:-translate-y-1 hover:border-indigo-400/40 hover:shadow-xl hover:shadow-indigo-500/10 focus:outline-none focus-visible:-translate-y-1 focus-visible:ring-2 focus-visible:ring-indigo-400'
        onClick={goToDetails}
        onKeyDown={handleCardKeyDown}
        role='button'
        tabIndex={0}
        aria-label={`View details for ${movieObj.title}`}
    >
        <div className='relative aspect-[2/3] w-full shrink-0 overflow-hidden bg-zinc-800'>
            {movieObj.poster_path ?
                <img
                    src={`https://image.tmdb.org/t/p/original${movieObj.poster_path}`}
                    alt={`${movieObj.title} poster`}
                    className='h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105'
                    loading='lazy'
                />
                :
                <div className='flex h-full w-full items-center justify-center px-2 text-center text-sm text-zinc-500'>
                    No image available
                </div>
            }
            <div className='pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/80 to-transparent'></div>
            <div className='absolute left-2 top-2 rounded-md bg-black/70 px-2 py-1 text-xs font-bold text-amber-400 backdrop-blur-sm'>
                ⭐ {rating}
            </div>
            <button
                type='button'
                onClick={handleWatchlistClick}
                aria-label={inWatchList ? `Remove ${movieObj.title} from watchlist` : `Add ${movieObj.title} to watchlist`}
                aria-pressed={inWatchList}
                className='absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-base leading-none text-white backdrop-blur-sm transition-colors duration-150 hover:bg-black/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-white'
            >
                {inWatchList ? '❌' : '❤️'}
            </button>
        </div>
        <div className='flex flex-1 flex-col gap-1 px-3 py-3'>
            <div className='line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-tight text-white' title={movieObj.title}>
                {movieObj.title}
            </div>
            <div className='text-xs font-medium text-zinc-400'>
                {releaseYear || '—'}
            </div>
        </div>
    </div>
)

}
export default MoviesCart
