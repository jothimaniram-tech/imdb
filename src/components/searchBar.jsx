const SearchBar = (props) => {
    const{query,onQueryChange,onSearch,onClear}=props;
    function handleKeyDown(e){
        if(e.key==='Enter'){
            onSearch()
        }
    }
    return (
        <div className='flex w-full items-center gap-2 sm:w-auto'>
            <div className='relative flex-1 sm:w-72'>
                <span className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500' aria-hidden='true'>🔍</span>
                <input
                    type='text'
                    value={query}
                    onChange={(e)=>onQueryChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder='Search movies...'
                    aria-label='Search movies'
                    className='w-full rounded-lg border border-white/10 bg-zinc-800/80 py-2.5 pl-9 pr-3 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors duration-150 hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                />
            </div>
            <button
                type='button'
                onClick={onSearch}
                className='shrink-0 rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300'
            >
                Search
            </button>
            {query &&
                <button
                    type='button'
                    onClick={onClear}
                    aria-label='Clear search'
                    className='shrink-0 rounded-lg border border-white/10 px-3 py-2.5 text-sm text-zinc-300 transition-colors duration-150 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                >
                    Clear
                </button>
            }
        </div>
    )
}

export default SearchBar
