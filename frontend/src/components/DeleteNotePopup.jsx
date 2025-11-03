import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Box, Flex, Button, Text } from '@chakra-ui/react'
import { Toaster, toaster } from "@/components/ui/toaster"
import {
    PopoverBody,
    PopoverContent,
    PopoverArrow,
    PopoverRoot,
    PopoverTitle,
    PopoverTrigger,
} from "@/components/ui/popover"
import { ErrorContext } from '../context/errorContext'
import { fetchNotes } from '../features/filter/filterSlice'

import apiRequest from '../lib/apiRequest'


function DeleteNotePopup({ noteId, closeDialog }) {
    // States
    const [isPopoverOpen, setIsPopoverOpen] = useState(false)
    // States to handle update note
    const [error, setError] = useState("")
    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    // Error Context
    const { currentError, updateError, errorToaster } = useContext(ErrorContext)
    // FilterContext

    // Initialize useNavigate to navigate programmatically
    const navigate = useNavigate()
    const dispatch = useDispatch()

    // Function to close the popover
    const handleClose = () => {
        setIsPopoverOpen(false)
    }

    // Function to handle delete
    const handleDeleteNote = async () => {
        console.log("Delete Note")
        setIsLoading(true)
        setError("")

        try {
            // PUT to update note endpoint
            const res = await apiRequest.delete(`note/${noteId}`, {
            })
            console.log("RES PUT:  ", res)

            // Store the message in state
            setMessage(res.data.message);

            // Trigger refetch of notes from the database
            dispatch(fetchNotes())

            // Trigger toaster and delay navigation for toaster display
            setTimeout(() => {
                setIsLoading(false)
                handleClose()   // Close the popover after the delete action
                closeDialog()   // Close Dialog
                window.location.reload()
            }, 2000)

        } catch (err) {
            console.log(err.response?.data?.message, "Error while deleting note")

            await updateError(err.response?.data?.message || "Error while deleting note")
            await errorToaster(err.response?.data?.message || "Error while deleting note")

            // Check if cookie token is expired (Unauthorized)
            if (err.response?.data?.status == 401) {
                // Delay navigation to show toast
                setTimeout(() => {
                    // Set loading state to false
                    setIsLoading(false)
                    // Navigate to login page if cookie expired
                    navigate("/login")
                }, 2000)
            }
            else {
                // Delay navigation to show toast
                setTimeout(() => {
                    // Set loading state to false
                    setIsLoading(false)
                    handleClose()   // Close the popover after the delete action
                    closeDialog()   // Close Dialog
                    // Navigate to login page if cookie expired
                    navigate("/note")
                    window.location.reload()
                }, 2000)
            }
        }
    }

    // Show the toaster after successful registration when "message" is updated
    useEffect(() => {
        if (message) {
            toaster.create({
                description: message,
                type: "success",
            })
        }
    }, [message])


    return (
        <PopoverRoot open={isPopoverOpen}>
            {/* <PopoverTrigger>
                <Button size={"xs"} onClick={() => setIsPopoverOpen(true)}>
                    Delete Note
                </Button>
            </PopoverTrigger> */}
            <div onClick={() => setIsPopoverOpen(true)}>
                <Button size={"xs"}>
                    Delete Note
                </Button>
            </div>
            <PopoverContent>
                {/* <PopoverArrow /> */}
                <PopoverBody>
                    <PopoverTitle fontWeight={"bold"}>
                        Confirm Delete Note
                    </PopoverTitle>
                    <Text mb={4}>
                        Are you sure you want to delete this note?
                    </Text>
                    <Button disabled={isLoading} variant={"outline"} onClick={handleDeleteNote}>
                        Confirm
                    </Button>
                    <Button ml={2} onClick={handleClose}>
                        Cancel
                    </Button>
                </PopoverBody>
            </PopoverContent>
        </PopoverRoot>
    )
}

export default DeleteNotePopup