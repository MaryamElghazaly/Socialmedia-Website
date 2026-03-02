import { createContext, useEffect, useState } from "react";
import { apiServices } from "../services/Api";

export const AuthContext = createContext();

export function AuthContextProvider({ children }) {

    const [UserToken, setUserToken] = useState(() => {
        const token = localStorage.getItem("token");
        return (token === "null" || token === "undefined") ? null : token;
    });
    const [isLoading, setIsLoading] = useState(false);
    const [userData, setUserData] = useState(null);


    useEffect(() => {
        if (UserToken != null) {
            apiServices.setToken(UserToken);
            getLoggedUserData();
        }
    }, [UserToken]);

    async function getLoggedUserData() {
        setIsLoading(true);

        try {
            const data = await apiServices.getLoggedUserData();
            setUserData(data.data.user);
            console.log(data.data.user);

        } catch (error) {
            if (error.response?.status == 401) {
                localStorage.removeItem("token");
                setUserToken(null);
            }
        } finally {
            setIsLoading(false);
        }

    }

    return (<AuthContext.Provider value={{ UserToken, setUserToken, isLoading, userData, setUserData }}>
        {children}
    </AuthContext.Provider>
    );
}