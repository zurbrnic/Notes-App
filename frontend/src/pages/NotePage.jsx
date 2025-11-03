import React, { useContext, useEffect, useState } from 'react'
import { Button, Container, Flex, Text, HStack } from '@chakra-ui/react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchNotes } from '../features/filter/filterSlice'
import { logout } from '../features/user/userSlice'


import Subbar from '../components/Subbar'
import FocusBar from '../components/FocusBar'
import FilterBar from '../components/FilterBar'
import NotesHolder from '../components/NotesHolder'

import { ErrorContext } from '../context/errorContext'
import { useUser } from '../context/userContext'
import apiRequest from '../lib/apiRequest'


const NotePage = () => {
  
  // Context
  const { user, logout, updateUser } = useUser();
  const { currentError, updateError, errorToaster } = useContext(ErrorContext);
  // const { user } = useSelector(state => state.user)
  
  // Redux States
  const { currentFilter, allNotes, isLoading, error } = useSelector(state => state.filter)

  // States
  const [loading, setLoading] = useState(true)  // State to track if notes have been loaded

  // Initialize useNavigate to navigate programmatically
  const navigate = useNavigate()
  const dispatch = useDispatch()


  // Initialize Load notes function when the /note page is loaded and no user is stored in the local storage
  // useEffect(() => {
  //   // console.log("NotePage useEffect", isNotesInitialized)
  //   if (!isNotesInitialized) return; // Wait until context has initialized

  //   // Only run this effect once currentNotes and allNotes context states are initialized
  //   if (isNotesInitialized) {
  //     if (Object.keys(allNotes).length > 0) {
  //       setLoading(false);
  //       // console.log("No RELOAD");
  //       console.log(Object.values(allNotes));
  //     } else {
  //       loadNotes();
  //       // console.log("RELOAD");
  //       // console.log("NotePage useEffect refetch:" , allNotes);
  //     }
  //   }
  // }, [allNotes, isNotesInitialized]);  // Run effect only when notes are initialized

  useEffect(() => {
    console.log("USER:  ", user)
    if (!user) return navigate('/login')
      console.log("Note Page Loaded")
    if (allNotes.length === 0) dispatch(fetchNotes())
  }, [dispatch, user, allNotes])

  useEffect(() => {
    if (error === 'Unauthorized') {
      dispatch(logout())
      navigate('/login')
    }
  }, [error])



  // GET notes from the /note endpoint
  // const loadNotes = async () => {

  //   // GET notes from /note endpoint
  //   try {
  //     const res = await apiRequest.get("/note", {})
  //     console.log("RES:  ", res.data.message, res.data.data)

  //     // Update the notes in the context
  //     await updateNotes(res.data.data)

  //     // Update loading state
  //     setLoading(false)
  //   }
  //   catch (err) {
  //     console.log(err.response?.data?.message, "Error while fetching notes")

  //     await updateError(err.response?.data?.message || "Error while fetching notes")
  //     await errorToaster(err.response?.data?.message || "Error while fetching notes")

  //     // Check if cookie token is expired (Unauthorized)
  //     if (err.response?.data?.status == 401) {
  //       // Delay navigation to show toast
  //       setTimeout(() => {
  //         // Log the user out by calling the login function from userContext (Reset state and local storage)
  //         logout();
  //         // Set loading state to false
  //         setLoading(false)
  //         // Navigate to login page if cookie expired
  //         navigate("/login")
  //       }, 2000)
  //     }
  //     else {
  //       // Delay navigation to show toast
  //       setTimeout(() => {
  //         // Set loading state to false
  //         setLoading(false)
  //         // Navigate to login page if cookie expired
  //         navigate("/")
  //       }, 2000)
  //     }
  //   }
  // }

  return (

    // Conditional: 
    // If no group filter is selected in the filterContext, the notepage shows the all group view

    // Else the note page shows the single group view 
    <Container className="note-page-content" p={0} maxW="container.lg" >

      {/* <Subbar title={"All Groups"}></Subbar> */}
      <Subbar title={currentFilter?.group ? currentFilter.group : "All Groups"}></Subbar>
      <FocusBar loading={isLoading}></FocusBar>
      <FilterBar></FilterBar>
      <NotesHolder loading={isLoading}></NotesHolder>

    </Container>

  )
}

export default NotePage