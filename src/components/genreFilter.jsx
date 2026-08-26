import { genreFilters } from '../constants/genre'

const GenreFilter = (props) => {
    const{selectedGenre,onChange}=props;
    return (
        <select
            value={selectedGenre}
            onChange={(e)=>onChange(e.target.value)}
            aria-label='Filter by genre'
            className='rounded-lg border border-white/10 bg-zinc-800/80 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors duration-150 hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
        >
            {genreFilters.map((genre)=>(
                <option key={genre.id} value={genre.id}>{genre.name}</option>
            ))}
        </select>
    )
}

export default GenreFilter
