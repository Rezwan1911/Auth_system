import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify"
import axios from "axios"


export const AppContext = createContext();


export const AppContextProvider = (props) => {

    const backendUrl = 'http://localhost:4000'
    const [isLoggedin, setIsLoggedin] = useState(false)
    const [userData, setUserData] = useState(false)

    const getUserData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/data')
            data.success ? setUserData(data.userData) : toast.error(data.message)
        } catch (error) {
            toast.error(data.message)
        }
    }

    const getAuthCheck = async () => {
        try {
            const { data } = await axios.get(backendUrl + 'api/auth/is-auth')
            if (data.success){
                setIsLoggedin(true)
                getUserData()
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    useEffect(() => {
        getAuthCheck();
    },[])

    const value = {
        backendUrl,
        isLoggedin, setIsLoggedin,
        userData, setUserData,
        getUserData
    }

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}