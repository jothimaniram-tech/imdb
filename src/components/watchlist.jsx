import {useState} from 'react'
import {Link} from 'react-router-dom'
import MoviesCart from './moviesCart'
import { useAuth } from '../hooks/useAuth'
import { readWatchlist, writeWatchlist } from '../utils/watchlistStorage'

const WatchList=()=>{
    const{user}=useAuth()
    const[watchListUser,setWatchListUser]=useState(user)
    const[AddToWatch,setAddToWatch]=useState(()=>readWatchlist(user))
    if(user!==watchListUser){
        setWatchListUser(user)
        setAddToWatch(readWatchlist(user))
    }
    function removeFromWatch(movieObj){
        const filteredMovie=AddToWatch.filter((movie)=> movie.id!== movieObj.id)
        setAddToWatch(filteredMovie)
        writeWatchlist(user,filteredMovie)
    }
    function noop(){}

    return(
        <div className='mx-auto max-w-7xl px-4 pb-16 pt-8 sm:px-6'>
            <h1 className='mb-1 text-2xl font-bold text-white sm:text-3xl'>
                My Watchlist{AddToWatch.length>0 ? ` (${AddToWatch.length})` : ''}
            </h1>
            <p className='mb-8 text-sm text-zinc-400'>Movies you've saved to watch later.</p>

            {AddToWatch.length===0 ?
                <div className='flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-zinc-900/60 px-6 py-16 text-center'>
                    <div className='text-5xl' aria-hidden='true'>🤍</div>
                    <h2 className='text-xl font-bold text-white'>Your Watchlist is Empty</h2>
                    <p className='max-w-sm text-sm text-zinc-400'>Save movies here to watch them later.</p>
                    <Link
                        to={'/'}
                        className='mt-3 inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300'
                    >
                        Browse Movies
                    </Link>
                </div>
                :
                <div className='grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'>
                    {AddToWatch.map((movie)=>(
                        <MoviesCart
                            key={movie.id}
                            movieObj={movie}
                            watchLists={AddToWatch}
                            AddToWatchList={noop}
                            removeFromWatch={removeFromWatch}
                        />
                    ))}
                </div>
            }
        </div>
    )
}
export default WatchList
