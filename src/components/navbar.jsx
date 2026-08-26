import {NavLink} from 'react-router-dom'
import Logos from '../assets/imdb-logo-23962421_std.jpg'
import { useAuth } from '../hooks/useAuth'

const navLinkClass=({isActive})=>
    `rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
        isActive ? 'bg-white/10 text-white' : 'text-zinc-300 hover:bg-white/5 hover:text-white'
    }`

const NavBar=()=>{
    const{user,logout}=useAuth()
    return(
        <header className='sticky top-0 z-50 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md'>
            <div className='mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6'>
                <NavLink to={'/'} className='flex shrink-0 items-center gap-2 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'>
                    <img className='h-8 w-auto rounded' src={Logos} alt='Movie app logo'/>
                    <span className='hidden text-lg font-extrabold tracking-tight text-white sm:inline'>Movies</span>
                </NavLink>
                <nav className='flex items-center gap-1 sm:gap-2'>
                    <NavLink to={'/'} end className={navLinkClass}>Home</NavLink>
                    {user ?
                        <>
                            <NavLink to={'/watchlist'} className={navLinkClass}>Watchlist</NavLink>
                            <NavLink to={'/profile'} className={navLinkClass} title={user.name}>
                                <span aria-hidden='true'>👤</span>
                                <span className='ml-1 hidden max-w-[6rem] truncate align-middle sm:inline'>{user.name}</span>
                            </NavLink>
                            <button
                                type='button'
                                onClick={logout}
                                className='rounded-lg px-3 py-2 text-sm font-semibold text-zinc-300 transition-colors duration-150 hover:bg-white/5 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                            >
                                Logout
                            </button>
                        </>
                        :
                        <>
                            <NavLink to={'/login'} className={navLinkClass}>Login</NavLink>
                            <NavLink to={'/signup'} className={navLinkClass}>Sign Up</NavLink>
                        </>
                    }
                </nav>
            </div>
        </header>
    )
}
export default NavBar
