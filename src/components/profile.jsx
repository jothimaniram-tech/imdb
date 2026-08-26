import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { readWatchlist } from '../utils/watchlistStorage'

const inputClass='w-full rounded-lg border border-white/10 bg-zinc-800/80 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors duration-150 hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'

const Profile = () => {
    const{user,updateProfile,logout}=useAuth()
    const navigate=useNavigate()
    const[isEditing,setIsEditing]=useState(false)
    const[nameInput,setNameInput]=useState(user?.name||'')
    const[error,setError]=useState('')
    const[success,setSuccess]=useState('')
    const[submitting,setSubmitting]=useState(false)

    if(!user){
        return null
    }

    const watchlistCount=readWatchlist(user).length
    const initials=user.name.trim().charAt(0).toUpperCase() || '?'
    const joinedDate=user.joinedAt
        ? new Date(user.joinedAt).toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})
        : 'N/A'

    function handleEditStart(){
        setNameInput(user.name)
        setError('')
        setSuccess('')
        setIsEditing(true)
    }
    function handleCancel(){
        setNameInput(user.name)
        setError('')
        setIsEditing(false)
    }
    function handleSubmit(e){
        e.preventDefault()
        setError('')
        setSuccess('')
        setSubmitting(true)
        setTimeout(()=>{
            const result=updateProfile({name:nameInput})
            setSubmitting(false)
            if(!result.success){
                setError(result.error)
                return
            }
            setSuccess('Profile updated.')
            setIsEditing(false)
        },300)
    }
    function handleLogout(){
        logout()
        navigate('/')
    }

    return (
        <div className='mx-auto max-w-2xl px-4 py-10 sm:px-6'>
            <div className='rounded-xl border border-white/10 bg-zinc-900/60 p-6 sm:p-8'>
                <div className='flex flex-col items-center gap-4 border-b border-white/10 pb-6 text-center sm:flex-row sm:text-left'>
                    <div
                        className='flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-3xl font-bold text-white'
                        aria-hidden='true'
                    >
                        {initials}
                    </div>
                    <div>
                        <h1 className='text-2xl font-bold text-white'>{user.name}</h1>
                        <p className='text-sm text-zinc-400'>{user.email}</p>
                    </div>
                </div>

                <div className='mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2'>
                    <div className='rounded-lg border border-white/10 bg-zinc-800/50 p-4'>
                        <div className='text-xs font-semibold uppercase tracking-wide text-zinc-500'>Member Since</div>
                        <div className='mt-1 text-sm font-medium text-zinc-200'>{joinedDate}</div>
                    </div>
                    <div className='rounded-lg border border-white/10 bg-zinc-800/50 p-4'>
                        <div className='text-xs font-semibold uppercase tracking-wide text-zinc-500'>Watchlist</div>
                        <div className='mt-1 text-sm font-medium text-zinc-200'>
                            {watchlistCount} {watchlistCount===1 ? 'movie' : 'movies'} saved
                        </div>
                    </div>
                </div>

                <div className='mt-8'>
                    <h2 className='mb-3 text-lg font-bold text-white'>Edit Profile</h2>
                    {!isEditing ?
                        <button
                            type='button'
                            onClick={handleEditStart}
                            className='rounded-lg border border-white/10 px-4 py-2.5 text-sm font-semibold text-zinc-200 transition-colors duration-150 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                        >
                            Edit Name
                        </button>
                        :
                        <form onSubmit={handleSubmit} className='flex flex-col gap-4' noValidate>
                            <div>
                                <label htmlFor='profile-name' className='mb-1 block text-sm font-medium text-zinc-300'>Display Name</label>
                                <input
                                    id='profile-name'
                                    type='text'
                                    value={nameInput}
                                    onChange={(e)=>setNameInput(e.target.value)}
                                    autoComplete='name'
                                    className={inputClass}
                                />
                            </div>
                            <div>
                                <label htmlFor='profile-email' className='mb-1 block text-sm font-medium text-zinc-300'>Email</label>
                                <input
                                    id='profile-email'
                                    type='email'
                                    value={user.email}
                                    disabled
                                    readOnly
                                    className={`${inputClass} cursor-not-allowed opacity-60`}
                                />
                            </div>
                            {error &&
                                <div role='alert' className='rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400'>
                                    {error}
                                </div>
                            }
                            <div className='flex flex-wrap gap-3'>
                                <button
                                    type='submit'
                                    disabled={submitting}
                                    className='rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-60'
                                >
                                    {submitting ? 'Saving...' : 'Save Changes'}
                                </button>
                                <button
                                    type='button'
                                    onClick={handleCancel}
                                    className='rounded-lg border border-white/10 px-5 py-2.5 text-sm font-semibold text-zinc-300 transition-colors duration-150 hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    }
                    {success && !isEditing &&
                        <p className='mt-3 text-sm text-emerald-400'>{success}</p>
                    }
                </div>

                <div className='mt-8 border-t border-white/10 pt-6'>
                    <button
                        type='button'
                        onClick={handleLogout}
                        className='rounded-lg bg-red-500/90 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-red-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-300'
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Profile
