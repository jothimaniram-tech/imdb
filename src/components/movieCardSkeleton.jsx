const MovieCardSkeleton = () => {
    return (
        <div className='flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-zinc-900' aria-hidden='true'>
            <div className='aspect-[2/3] w-full animate-pulse bg-zinc-800'></div>
            <div className='flex flex-col gap-2 px-3 py-3'>
                <div className='h-4 w-4/5 animate-pulse rounded bg-zinc-800'></div>
                <div className='h-3 w-2/5 animate-pulse rounded bg-zinc-800'></div>
            </div>
        </div>
    )
}

export default MovieCardSkeleton
