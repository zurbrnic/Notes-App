import { createContext, useState } from "react"
import { Toaster, toaster } from "@/components/ui/toaster"


export const ErrorContext = createContext()

export const ErrorContextProvider = ({ children }) => {
    // States
    const [currentError, setCurrentError] = useState(() => {
        // Try to get the user from localStorage
        const savedUser = localStorage.getItem('user');

        // Check if user exists in localStorage and set currenterror property
        if (savedUser) {
            const user = JSON.parse(savedUser);
            // console.log("ErrorContext saved user", user.currenterror)

            // If settings exists, return it; otherwise, return default settings
            return user.currenterror ? user.currenterror : "Error occured";
        }

        // If no user is found in localStorage, return default settings
        return "Error occured"; // Default value
    });

    // Error Handling Functions
    const updateError = async (newError) => {
       
        // Retrieve the current user data from localStorage
        const currentUser = JSON.parse(localStorage.getItem("user"))

        if (currentUser) {
            // Merge the updated properties with the existing data
            currentUser.currenterror = newError;

            // Update "curretsettings" state and "user.settings" in the localStorage
            setCurrentError(currentUser.error);
            localStorage.setItem("user", JSON.stringify(currentUser)) // Save user data in localStorage
        }
    };

    const errorToaster = async (errorToast) => {
        toaster.create({
            description: errorToast,
            type: "error",
        })
    }

    return (
        <ErrorContext.Provider value={{ currentError, updateError, errorToaster }} >
            {children}
        </ErrorContext.Provider>
    )
}
