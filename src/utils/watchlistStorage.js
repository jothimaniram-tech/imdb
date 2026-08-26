/**
 * Watchlist persistence, keyed per logged-in user so user A never sees
 * user B's saved movies. Kept independent of AuthContext - it only needs
 * the current user's email, it doesn't know how auth works.
 */
export function getWatchlistKey(user){
    return user && user.email ? `watchlist_${user.email}` : null
}

export function readWatchlist(user){
    const key=getWatchlistKey(user)
    if(!key) return []
    const stored=localStorage.getItem(key)
    return stored ? JSON.parse(stored) : []
}

export function writeWatchlist(user,list){
    const key=getWatchlistKey(user)
    if(!key) return
    localStorage.setItem(key, JSON.stringify(list))
}
