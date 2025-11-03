import React, { useEffect, useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { Card, Button, Box, Container, Stack, Input, Textarea, Flex, Text, HStack, VStack } from '@chakra-ui/react'
import { MdModeEdit } from "react-icons/md"
import { GrView } from "react-icons/gr"
import { setEditNote } from '../features/filter/filterSlice'

import getPiNumberCircle from '../lib/ratingSelector'


function NoteCard(props) {
    // Destructure the props
    const bgColor = props.color || "grey.100" // Default background color
    const noteTitle = props.title
    const noteClass = props.className
    const noteGroup = props.group
    const noteDate = props.date
    const noteRating = props.rating
    const noteText = props.text
    const noteClickEvent = props.onClick

    // Initialize useNavigate to navigate programmatically
    const navigate = useNavigate()
    const dispatch = useDispatch()

    // Note text overflow logic
    const textRef = useRef(null)  // Reference to the Text component
    const [isOverflowing, setIsOverflowing] = useState(false)
    // Check if the content is overflowing
    useEffect(() => {
        const checkOverflow = () => {
            if (textRef.current) {
                setIsOverflowing(textRef.current.scrollHeight > textRef.current.clientHeight)
            }
        }

        checkOverflow()  // Run on initial render
        window.addEventListener('resize', checkOverflow)  // Check overflow on window resize

        return () => {
            window.removeEventListener('resize', checkOverflow)
        }
    }, [noteText])

    // Handle Edit Note
    const editNoteHandler = () => {
        dispatch(setEditNote(props)) // store note in redux
        navigate('/updatenote')
    }


    return (
        <Box
            width={320}
            height={360}
            border="2px"
            borderColor="black"
            borderRadius="md"
            boxShadow="md"
            display="flex"
            flexDirection="column"
            cursor={"pointer"}
            _hover={{
                opacity: 0.9,
                transform: "scale(1.03)",
                transition: "transform 0.3s ease, opacity 0.3s ease",
            }}
            _focus={{ boxShadow: "0 0 0 10px blue", opacity: 1 }}
            onClick={noteClickEvent}
        >
            <Box p={0}>
                <Stack spacing={4}>
                    {/* First Flex: Card Title and Class */}
                    <Flex
                        alignItems="center"
                        justifyContent="space-between"
                        flexDir={{ base: "column", sm: "row" }}
                        height={{ base: "60px", sm: "50px" }}
                        pl={4}
                        pr={4}
                        pt={2}
                        pb={2}
                        border="1px"
                        borderColor="black"
                        borderRadius="md"
                        bg={bgColor}  // Using color prop
                        opacity={0.9}
                    >
                        <Text
                            fontWeight="bold"
                            fontSize={"lg"}
                        >
                            {/* Note Title */}
                            {noteTitle}

                        </Text>
                        <Text fontSize={"md"}>
                            {noteClass}
                        </Text>
                    </Flex>

                    {/* Second Flex: Date and Icon */}
                    <Flex
                        alignItems="center"
                        justifyContent="space-between"
                        flexDir={{ base: "row", sm: "row" }}
                        pl={4}
                        pr={4}
                    >
                        <Text fontSize={"sm"}>
                            {noteDate}
                        </Text>
                        <Text>
                            {getPiNumberCircle(noteRating, 30)}
                        </Text>
                    </Flex>

                    {/* Horizontal line below the second Flex */}
                    <Box borderBottom="1px solid" borderColor="gray.300" ml={2} mr={2} />

                    {/* Note Text */}
                    <Box
                        // bg={"grey"}
                        maxH={"195px"}
                        position={"relative"}
                    >
                        <Text
                            ref={textRef}
                            p={2}
                            fontSize="sm"
                            color="gray.700"
                            pl={4}
                            pr={4}
                            maxH={"195px"}
                            h={"195px"}
                            whiteSpace={'pre-wrap'}
                            overflow={"hidden"}
                            overflowY="auto"
                            css={{
                                '&::-webkit-scrollbar': {
                                    width: '8px',
                                    opacity: 0,
                                    transition: 'opacity 0.3s ease',
                                },
                                '&:hover::-webkit-scrollbar': {
                                    opacity: 1,
                                },
                                '&::-webkit-scrollbar-thumb': {
                                    backgroundColor: 'rgba(0,0,0,0.0)',
                                },
                                '&:hover::-webkit-scrollbar-thumb': {
                                    backgroundColor: 'rgba(0,0,0,0.5)',
                                    borderRadius: '6px',
                                },
                                '&::-webkit-scrollbar-track': {
                                    background: 'transparent',
                                },
                            }}
                        >
                            {noteText}
                        </Text>

                        {/* Fade out effect at the bottom */}
                        {isOverflowing && (
                            <Box
                                position="absolute"
                                bottom={0}
                                left={0}
                                right={0}
                                height="30px" // Height of the fade effect
                                background="linear-gradient(to bottom, rgba(1, 255, 255, 0) 0%, rgba(0, 0, 0, 0.05) 70%, rgba(1, 1, 1, 0.0) 100%)"
                                pointerEvents="none"
                            />
                        )}
                    </Box>
                </Stack>
            </Box>

            {/* /* Horizontal line below the second Flex */}
            <Box borderBottom="1px solid" borderColor="gray.300" ml={2} mr={2} />

            {/* Card Footer with Action Buttons */}
            <Box
                display="flex"
                justifyContent="center"
                pl={4}
                pr={4}
                pb={4}
                mt="auto"
            >
                {/* <Button variant="outline" size="sm" mr={2}>
                    <GrView />
                    View
                </Button> */}
                <Button size="xs"
                    onClick={(e) => {
                        e.stopPropagation() // prevent parent click from firing
                        editNoteHandler()
                    }}
                >
                    <MdModeEdit />
                    Edit
                </Button>
            </Box>
        </Box>
    )
}

export default NoteCard
