import {useState} from 'react'
import {Link,Navigate,useNavigate} from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

const inputClass='w-full rounded-lg border border-white/10 bg-zinc-800/80 px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors duration-150 hover:border-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400'

const Signup = () => {
    const{user,signup}=useAuth()
    const navigate=useNavigate()
    const[name,setName]=useState('')
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')
    const[confirmPassword,setConfirmPassword]=useState('')
    const[error,setError]=useState('')
    const[submitting,setSubmitting]=useState(false)

    if(user){
        return <Navigate to='/' replace/>
    }

    function handleSubmit(e){
        e.preventDefault()
        setError('')
        setSubmitting(true)
        setTimeout(()=>{
            const result=signup(name,email,password,confirmPassword)
            setSubmitting(false)
            if(!result.success){
                setError(result.error)
                return
            }
            navigate('/',{replace:true})
        },300)
    }

    return (
        <div className='mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12 sm:px-6'>
            <div className='rounded-xl border border-white/10 bg-zinc-900/60 p-6 sm:p-8'>
                <h1 className='mb-1 text-2xl font-bold text-white'>Create your account</h1>
                <p className='mb-6 text-sm text-zinc-400'>Sign up to save movies to your watchlist.</p>
                <form onSubmit={handleSubmit} className='flex flex-col gap-4' noValidate>
                    <div>
                        <label htmlFor='signup-name' className='mb-1 block text-sm font-medium text-zinc-300'>Name</label>
                        <input
                            id='signup-name'
                            type='text'
                            value={name}
                            onChange={(e)=>setName(e.target.value)}
                            placeholder='Jane Doe'
                            autoComplete='name'
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label htmlFor='signup-email' className='mb-1 block text-sm font-medium text-zinc-300'>Email</label>
                        <input
                            id='signup-email'
                            type='email'
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            placeholder='you@example.com'
                            autoComplete='email'
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label htmlFor='signup-password' className='mb-1 block text-sm font-medium text-zinc-300'>Password</label>
                        <input
                            id='signup-password'
                            type='password'
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            placeholder='••••••••'
                            autoComplete='new-password'
                            className={inputClass}
                        />
                    </div>
                    <div>
                        <label htmlFor='signup-confirm-password' className='mb-1 block text-sm font-medium text-zinc-300'>Confirm Password</label>
                        <input
                            id='signup-confirm-password'
                            type='password'
                            value={confirmPassword}
                            onChange={(e)=>setConfirmPassword(e.target.value)}
                            placeholder='••••••••'
                            autoComplete='new-password'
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
                        {submitting ? 'Creating account...' : 'Sign Up'}
                    </button>
                </form>
                <p className='mt-6 text-center text-sm text-zinc-400'>
                    Already have an account? <Link to='/login' className='font-semibold text-indigo-400 hover:text-indigo-300'>Log in</Link>
                </p>
            </div>
        </div>
    )
}

export default Signup
