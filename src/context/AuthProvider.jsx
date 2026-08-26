import { useCallback, useState } from 'react'
import { AuthContext } from './AuthContext'

const USERS_KEY = 'demoUsers'
const SESSION_KEY = 'authSession'

function readUsers(){
    const stored = localStorage.getItem(USERS_KEY)
    return stored ? JSON.parse(stored) : []
}
function writeUsers(users){
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
}
function readSession(){
    const stored = localStorage.getItem(SESSION_KEY)
    return stored ? JSON.parse(stored) : null
}
function writeSession(session){
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

/**
 * Demo-only frontend auth: accounts and the active session both live in
 * localStorage, no backend involved. login/signup return { success, error }
 * instead of throwing so form components can show inline messages.
 */
export function AuthProvider({children}){
    const[user,setUser]=useState(()=>readSession())

    const signup=useCallback((name,email,password,confirmPassword)=>{
        const trimmedName=(name||'').trim()
        const normalizedEmail=(email||'').trim().toLowerCase()
        if(!trimmedName || !normalizedEmail || !password || !confirmPassword){
            return {success:false, error:'All fields are required.'}
        }
        if(password!==confirmPassword){
            return {success:false, error:'Passwords do not match.'}
        }
        if(password.length<6){
            return {success:false, error:'Password must be at least 6 characters.'}
        }
        const users=readUsers()
        if(users.some((existing)=>existing.email===normalizedEmail)){
            return {success:false, error:'An account with this email already exists.'}
        }
        const joinedAt=new Date().toISOString()
        writeUsers([...users,{name:trimmedName,email:normalizedEmail,password,joinedAt}])
        const session={name:trimmedName,email:normalizedEmail,joinedAt}
        writeSession(session)
        setUser(session)
        return {success:true}
    },[])

    const login=useCallback((email,password)=>{
        const normalizedEmail=(email||'').trim().toLowerCase()
        if(!normalizedEmail || !password){
            return {success:false, error:'Email and password are required.'}
        }
        const users=readUsers()
        const matchedUser=users.find((existing)=>existing.email===normalizedEmail && existing.password===password)
        if(!matchedUser){
            return {success:false, error:'Invalid email or password.'}
        }
        const session={name:matchedUser.name,email:matchedUser.email,joinedAt:matchedUser.joinedAt}
        writeSession(session)
        setUser(session)
        return {success:true}
    },[])

    const logout=useCallback(()=>{
        localStorage.removeItem(SESSION_KEY)
        setUser(null)
    },[])

    const updateProfile=useCallback((updates)=>{
        if(!user){
            return {success:false, error:'You must be logged in to update your profile.'}
        }
        const nextName=(updates.name||'').trim()
        if(!nextName){
            return {success:false, error:'Name cannot be empty.'}
        }
        const nextSession={...user,name:nextName}
        writeSession(nextSession)
        const users=readUsers()
        const nextUsers=users.map((existing)=>
            existing.email===user.email ? {...existing,name:nextName} : existing
        )
        writeUsers(nextUsers)
        setUser(nextSession)
        return {success:true}
    },[user])

    return (
        <AuthContext.Provider value={{user,signup,login,logout,updateProfile}}>
            {children}
        </AuthContext.Provider>
    )
}
