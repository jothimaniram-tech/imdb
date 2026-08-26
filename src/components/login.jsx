import {useState} from 'react'
import {Link,Navigate,useLocation,useNavigate} from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const inputClass='w-full rounded-lg border border-white/10 bg-zinc-800/80 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors duration-150 hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'

const Login = () => {
    const{user,login}=useAuth()
    const navigate=useNavigate()
    const location=useLocation()
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')
    const[error,setError]=useState('')
    const[submitting,setSubmitting]=useState(false)

    if(user){
        return <Navigate to='/' replace/>
    }

    const redirectTo=location.state?.from?.pathname || '/'

    function handleSubmit(e){
        e.preventDefault()
        setError('')
        setSubmitting(true)
        setTimeout(()=>{
            const result=login(email,password)
            setSubmitting(false)
            if(!result.success){
                setError(result.error)
                return
            }
            navigate(redirectTo,{replace:true})
        },300)
    }

    return (
        <div className='mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12 sm:px-6'>
            <div className='rounded-xl border border-white/10 bg-zinc-900/60 p-6 sm:p-8'>
                <h1 className='mb-1 text-2xl font-bold text-white'>Welcome back</h1>
                <p className='mb-6 text-sm text-zinc-400'>Log in to manage your watchlist.</p>
                <form onSubmit={handleSubmit} className='flex flex-col gap-4' noValidate>
                    <div>
                        <label htmlFor='login-email' className='mb-1 block text-sm font-medium text-zinc-300'>Email</label>
                        <input
                            id='login-email'
                            type='email'
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            placeholder='you@example.com'
                            autoComplete='email'
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label htmlFor='login-password' className='mb-1 block text-sm font-medium text-zinc-300'>Password</label>
                        <input
                            id='login-password'
                            type='password'
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            placeholder='••••••••'
                            autoComplete='current-password'
                            className={inputClass}
                        />
                    </div>
                    {error &&
                        <div role='alert' className='rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-400'>
                            {error}
                        </div>
                    }
                    <button
                        type='submit'
                        disabled={submitting}
                        className='mt-2 rounded-lg bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-indigo-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-60'
                    >
                        {submitting ? 'Logging in...' : 'Log In'}
                    </button>
                </form>
                <p className='mt-6 text-center text-sm text-zinc-400'>
                    Don't have an account? <Link to='/signup' className='font-semibold text-indigo-400 hover:text-indigo-300'>Sign up</Link>
                </p>
            </div>
        </div>
    )
}

export default Login
