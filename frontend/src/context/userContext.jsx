import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUser = () => {
  return useContext(UserContext);
};

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  )


  // Get user data from localStorage and update user (executed when reloading/rerendering of page)
  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [])


  // Update "user" state and "user" in local storage when successfully logged in (used in loginHandler)
  const updateUser = (userData) => {
    // Retrieve the current user data from localStorage
    let currentUserData = JSON.parse(localStorage.getItem("user"))

    // Merge the updated properties with the existing data
    userData = { ...currentUserData, ...userData }

    // Update "user" state and "user" in the localStorage
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData)) // Save user data in localStorage
    // console.log(JSON.parse(localStorage.getItem("user")))
  };


  // Removes "user" state and "user" in local storage when logged out successfully
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user"); // Clear user data from localStorage
  };

  return (
    <UserContext.Provider value={{ user, updateUser, logout }}>
      {children}
    </UserContext.Provider>
  );
};