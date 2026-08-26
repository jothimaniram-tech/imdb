const SORT_OPTIONS = [
    { value: 'default', label: 'Default' },
    { value: 'desc', label: 'Rating: High to Low' },
    { value: 'asc', label: 'Rating: Low to High' },
]

const SortControl = (props) => {
    const{sortOption,onChange}=props;
    return (
        <select
            value={sortOption}
            onChange={(e)=>onChange(e.target.value)}
            aria-label='Sort by rating'
            className='rounded-lg border border-white/10 bg-zinc-800/80 px-4 py-2.5 text-sm font-medium text-zinc-100 transition-colors duration-150 hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
        >
            {SORT_OPTIONS.map((option)=>(
                <option key={option.value} value={option.value}>{option.label}</option>
            ))}
        </select>
    )
}

export default SortControl
