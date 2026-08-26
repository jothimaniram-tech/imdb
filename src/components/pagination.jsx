const Pagination = (props) => {
    const{handleNext,handlePrevious,pageNo,totalPages}=props;
    const isFirstPage=pageNo<=1
    const isLastPage=totalPages ? pageNo>=totalPages : false
    return (
        <div className='mt-10 flex items-center justify-center gap-3'>
            <button
                type='button'
                onClick={handlePrevious}
                disabled={isFirstPage}
                aria-label='Previous page'
                className='flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-200 transition-colors duration-150 hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-zinc-900'
            >
                <i className='fa-solid fa-arrow-left'></i>
            </button>
            <div className='min-w-[6rem] text-center text-sm font-semibold text-zinc-300'>
                Page {pageNo}{totalPages ? ` of ${totalPages}` : ''}
            </div>
            <button
                type='button'
                onClick={handleNext}
                disabled={isLastPage}
                aria-label='Next page'
                className='flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-200 transition-colors duration-150 hover:bg-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-zinc-900'
            >
                <i className='fa-solid fa-arrow-right'></i>
            </button>
        </div>
    )
}

export default Pagination
