import React, { useContext, useEffect, useState } from 'react'
import { Fieldset, Button, Box, Container, Stack, Input, Textarea, Flex, Text, HStack } from '@chakra-ui/react'
import { Toaster, toaster } from "@/components/ui/toaster"
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'

import NoteCard from './NoteCard'
import ClassCard from './ClassCard'
import LoadingNoteSkeleton from './LoadingNoteSkeleton'
import NoNotesPlaceholder from './NoNotesPlaceholder'
import SectionTitle from './sectionTitle'
import NoteDialog from './NoteDialog'
import { updateNotes } from '../features/filter/filterSlice'


import apiRequest from '../lib/apiRequest'
import formatCreatedAt from '../lib/formatDate'
import { ErrorContext } from '../context/errorContext'



function NotesHolder(props) {
  // // Use Context
  // const { currentError } = useContext(ErrorContext)

  const dispatch = useDispatch()

  // Redux States
  const { currentNotes, isLoading } = useSelector((state) => state.filter)
  const { error } = useSelector((state) => state.filter)

  // Local States
  const [selectedNote, setSelectedNote] = useState(null)  // State for selected note
  const [isDialogOpen, setIsDialogOpen] = useState(false)  // State for dialog visibility
  const [isExpanded, setIsExpanded] = useState(true)


  // Get Expanded value from Section Title component
  const expandedValueSectionTitle = (expandedStateChild) => {
    setIsExpanded(expandedStateChild)
  }

  // Handle Click on Note to open Dialog
  const handleNoteCardClick = (note) => {
    setSelectedNote(note)   // Set selected note data
    setIsDialogOpen(true)   // Open dialog
  }

  // Handle Close Dialog
  const handleCloseDialog = () => {
    setIsDialogOpen(false)  // Close dialog
    setSelectedNote(null)   // Clear selected note
  }


  // Optional: refetch notes when error or empty list
  // useEffect(() => {
  //   if (error) console.error('Error:', error)
  // }, [error])



  // Early return for loading state 
  if (props.loading) {
    return (
      <Container maxW={"1140px"} px={0} mb={4} mt={4}>
        <LoadingNoteSkeleton></LoadingNoteSkeleton>
      </Container>
    )
  }

  // Early Return when no notes are available
  if ((!currentNotes || currentNotes.length === 0)) {
    return (
      <Container maxW={"1140px"} px={0} mb={4} mt={4}>
        <NoNotesPlaceholder></NoNotesPlaceholder>
      </Container >
    )
  }

  // Normal Notes view
  return (
    <Container
      maxW={"1140px"}
      px={0}
      mb={4} mt={4}
      border={10}
      borderColor="black"
      borderRadius="sm"
      boxShadow="md"
    >

      <SectionTitle sectionTitle={"Notes"} updateParent={expandedValueSectionTitle}></SectionTitle>

      {isExpanded ? (
        <Flex
          className='note-holder'
          wrap="wrap"        // Allows the items to wrap onto a new line when space is insufficient
          justify={{ base: "center", sm: "flex-start" }} // Align items to the start of the row
          gap={4}
          px={4}
          py={5}
        >

          {
            // Iterate over the values of currentNotes (use Object.values to get the array of note objects)
            Object.values(currentNotes).map((item) => (
              <NoteCard
                key={item._id}
                noteId={item._id}
                title={item.title}
                date={formatCreatedAt(item.createdAt)}
                className={item.class}
                group={item.group}
                abstract={item.abstract}
                rating={item.rating}
                text={item.text}
                tags={item.tags}
                color={item.color}
                onClick={() => handleNoteCardClick(item)}
              />
            ))
          }
        </Flex>
      ) :
        (
          <></>
        )
      }

      {/* Dialog to display Note details */}
      {selectedNote && (
        <NoteDialog
          selNote={selectedNote}
          dialogOpen={isDialogOpen}
          closeDialog={handleCloseDialog}
        ></NoteDialog>
      )}

    </Container >
  )
}

export default NotesHolder