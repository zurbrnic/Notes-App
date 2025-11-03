import React, { useContext, useEffect, useState } from 'react'
import { Button, Container, Flex, Text, HStack } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'


import Subbar from '../components/Subbar'
import FocusBar from '../components/FocusBar'
import FilterBar from '../components/FilterBar'
import NotesHolder from '../components/NotesHolder'

import { FilterContext } from '../context/filterContext'
import { ErrorContext } from '../context/errorContext'
import { useUser } from '../context/userContext'
import apiRequest from '../lib/apiRequest'


const NotePage = () => {
  // Use filterContext
  const { currentFilter, currentNotes, allNotes, isNotesInitialized, updateFilter, updateNotes } = useContext(FilterContext);
  const { currentError, updateError, errorToaster } = useContext(ErrorContext);

  // Use userContext
  const { user, logout, updateUser } = useUser();

  // States
  const [loading, setLoading] = useState(true)  // State to track if notes have been loaded

  // Initialize useNavigate to navigate programmatically
  const navigate = useNavigate()

  // Initialize Load notes function when the /note page is loaded and no user is stored in the local storage
  useEffect(() => {
    // console.log("NotePage useEffect", isNotesInitialized)
    if (!isNotesInitialized) return; // Wait until context has initialized

    // Only run this effect once currentNotes and allNotes context states are initialized
    if (isNotesInitialized) {
      if (Object.keys(allNotes).length > 0) {
        setLoading(false);
        // console.log("No RELOAD");
        console.log(Object.values(allNotes));
      } else {
        loadNotes();
        // console.log("RELOAD");
        // console.log("NotePage useEffect refetch:" , allNotes);
      }
    }
  }, [allNotes, isNotesInitialized]);  // Run effect only when notes are initialized


  // GET notes from the /note endpoint
  const loadNotes = async () => {

    // GET notes from /note endpoint
    try {
      const res = await apiRequest.get("/note", {})
      console.log("RES:  ", res.data.message, res.data.data)

      // Update the notes in the context
      await updateNotes(res.data.data)

      // Update loading state
      setLoading(false)
    }
    catch (err) {
      console.log(err.response?.data?.message, "Error while fetching notes")

      await updateError(err.response?.data?.message || "Error while fetching notes")
      await errorToaster(err.response?.data?.message || "Error while fetching notes")

      // Check if cookie token is expired (Unauthorized)
      if (err.response?.data?.status == 401) {
        // Delay navigation to show toast
        setTimeout(() => {
          // Log the user out by calling the login function from userContext (Reset state and local storage)
          logout();
          // Set loading state to false
          setLoading(false)
          // Navigate to login page if cookie expired
          navigate("/login")
        }, 2000)
      }
      else {
        // Delay navigation to show toast
        setTimeout(() => {
          // Set loading state to false
          setLoading(false)
          // Navigate to login page if cookie expired
          navigate("/")
        }, 2000)
      }
    }
  }

  return (

    // Conditional: 
    // If no group filter is selected in the filterContext, the notepage shows the all group view

    // Else the note page shows the single group view 
    <Container className="note-page-content" p={0} maxW="container.lg" >

      {/* <Subbar title={"All Groups"}></Subbar> */}
      <Subbar title={currentFilter?.group ? currentFilter.group : "All Groups"}></Subbar>
      <FocusBar loading={loading}></FocusBar>
      <FilterBar></FilterBar>
      <NotesHolder loading={loading}></NotesHolder>

    </Container>

  )
}

export default NotePage