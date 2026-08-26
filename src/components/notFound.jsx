import {Link} from 'react-router-dom'

const NotFound = () => {
    return (
        <div className='mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center gap-4 px-4 text-center'>
            <div className='text-7xl font-black tracking-tight text-white/10 sm:text-8xl'>404</div>
            <h1 className='text-2xl font-bold text-white'>Page not found</h1>
            <p className='text-sm text-zinc-400'>The page you're looking for doesn't exist or has been moved.</p>
            <Link
                to={'/'}
                className='mt-2 inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300'
            >
                Back to Movies
            </Link>
        </div>
    )
}

export default NotFound
