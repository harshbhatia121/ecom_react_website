import { createContext , useState ,useContext} from "react";

const AuthContext = createContext(null);

export default function AuthProvider({ children }){
    const [user, setUser] = useState(
        localStorage.getItem("currentUserEmail")
        ? {email: localStorage.getItem("currentUserEmail")} : null
    );

    function signUp(email, password) {
        const users = JSON.parse(localStorage.getItem('user') || '[]');

        if (users.find(u => u.email === email)){
            return{success: false, error: "Email already exist"}
        }

        const newUser = {email, password };
        users.push(newUser);
        localStorage.setItem("user", JSON.stringify(users));   
        localStorage.setItem("currectUserEmail", email);   
        
        setUser({email});

        return {success: true};
    }

    function login(email, password){
        const users = JSON.parse(localStorage.getItem('user') || '[]');
        const user = users.find(
            u => u.email === email && u.password === password
        );

        if(!user){
            return{success: false, error: "Invalid email or password"}
        }

        localStorage.setItem("currentUserEmail", email)
        setUser({email});

        return {success: true};
    }

    function logout(){
        localStorage.removeItem("currectUserEmail");
        setUser(null);
    }

    return <AuthContext.Provider value={{signUp, user, logout, login}} >{children}</AuthContext.Provider>

}

export function useAuth(){
    const context = useContext(AuthContext)
    
    return context;
}