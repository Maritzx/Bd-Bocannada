import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../lib/firebase";
import { onAuthStateChanged, signInAnonymously } from "firebase/auth";


const AuthCtx = createContext();
export const useAuth = () => useContext(AuthCtx);


export function AuthProvider({ children }){
const [user, setUser] = useState(null);
const [loading, setLoading] = useState(true);


useEffect(() => {
const unsub = onAuthStateChanged(auth, (u) => {
setUser(u);
setLoading(false);
});
// anónimo por defecto (cámbialo cuando metas email/password)
if(!auth.currentUser) signInAnonymously(auth);
return () => unsub();
}, []);


return (
<AuthCtx.Provider value={{ user, loading }}>
{children}
</AuthCtx.Provider>
);
}