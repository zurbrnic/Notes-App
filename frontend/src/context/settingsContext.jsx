import { createContext, useState, useEffect } from "react"


export const SettingsContext = createContext()

export const SettingsContextProvider = ({ children }) => {
    const [currentSettings, setCurrentSettings] = useState(() => {
        // Try to get the user from localStorage
        const savedUser = localStorage.getItem('user');

        // Check if user exists in localStorage and has settings
        if (savedUser) {
            const user = JSON.parse(savedUser);
            return user.settings ? user.settings : { spotlight: [] }; // If settings exists, return it; otherwise, return default settings
        }

        // If no user is found in localStorage, return default settings
        return { spotlight: [] }; // Default value
    });



    // Initialize currentSettings when loging in
    const initializeSettings = async (userSettings) => {
        setCurrentSettings(userSettings)
    };

    // Get user settings from localStorage and update currentSettings (executed when reloading/rerendering of page)
    // useEffect(() => {
    //     const storedUser = localStorage.getItem("user");
    //     if (storedUser) {
    //         const user = JSON.parse(storedUser);
    //         // Set currentSettings from user settings stored in localStorage
    //         setCurrentSettings(user.settings || { spotlight: [] });
    //     }
    // }, []);


    const updateSettings = async (updatedSettings) => {
       
        // Retrieve the current user data from localStorage
        const currentUser = JSON.parse(localStorage.getItem("user"))

        if (currentUser) {
            // Merge the updated properties with the existing data
            currentUser.settings = { ...currentUser.settings, ...updatedSettings }

            // Update "curretsettings" state and "user.settings" in the localStorage
            setCurrentSettings(currentUser.settings);
            localStorage.setItem("user", JSON.stringify(currentUser)) // Save user data in localStorage
        }
    };


    return (
        <SettingsContext.Provider value={{ currentSettings, initializeSettings, updateSettings }} >
            {children}
        </SettingsContext.Provider>
    )
}
