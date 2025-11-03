import React from 'react'
import { Box, Flex, Stack, HStack, Text } from '@chakra-ui/react'
import { Tooltip } from "@/components/ui/tooltip"

import {
    PiNumberCircleOne,
    PiNumberCircleTwo,
    PiNumberCircleThree,
    PiNumberCircleFour,
    PiNumberCircleFive,
    PiCircle
} from "react-icons/pi"

import getPiNumberCircle from '../lib/ratingSelector'


function FocusedNoteCard(props) {
    // Destructure the props
    const bgColor = props.color || "grey.100"; // Default background color
    const noteTitle = props.title
    const noteClass = props.className
    const noteDate = props.date
    const noteRating = props.rating
    const noteText = props.text
    const noteAbstract = props.abstract
    // const noteClickEvent = props.onClick


    return (

        <Box
            width={{ base: 140, sm: 180 }}
            minWidth={{ base: 140, sm: 180 }} // enforce min width
            maxWidth={{ base: 140, sm: 180 }} // enforce max width
            height={100}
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
        // onClick={noteClickEvent}
        >
            <Box
                p={0}
                h={100}
            >
                <Stack
                    h={100}
                >
                    {/* First Flex: Card Title and Class */}
                    <Flex
                        alignItems="center"
                        justifyContent="space-between"
                        flexDir={{ base: "column", sm: "row" }}
                        height={{ base: "45px", sm: "30px" }}
                        pl={{ base: "2", sm: "4" }}
                        pr={{ base: "2", sm: "4" }}
                        pt={{ base: "1", sm: "2" }}
                        pb={{ base: "1", sm: "2" }}
                        border="1px"
                        borderColor="black"
                        borderRadius="md"
                        bg={bgColor}  // Using color prop
                        opacity={0.9}
                    >

                        <Box maxW="55%" overflow="hidden">
                            <Tooltip content={noteTitle}>
                                <Text
                                    fontWeight="bold"
                                    fontSize="sm"
                                    isTruncated
                                    whiteSpace="nowrap"
                                >
                                    {noteTitle}
                                </Text>
                            </Tooltip>
                        </Box>

                        <Box maxW="40%" overflow="hidden">
                            <Tooltip content={noteClass}>
                                <Text
                                    fontSize="sm"
                                    isTruncated
                                    whiteSpace="nowrap"
                                    textAlign="right"
                                >
                                    {noteClass}
                                </Text>
                            </Tooltip>
                        </Box>
                    </Flex>

                    <Flex
                        justifyContent="space-between"
                        w={"100%"}
                        overflow={"hidden"}
                        height={"55px"}

                    >
                        <Text
                            fontSize={"sm"}
                            pl={2}
                            pr={2}
                            maxWidth="90%"
                            overflowY={"auto"}
                            overflowX={"hidden"}  // prevent horizontal scroll
                            whiteSpace={"normal"} // allow wrapping
                            css={{
                                '&::-webkit-scrollbar': {
                                    width: '6px',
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
                            {noteAbstract}
                        </Text>

                        <Text pt={4} px={1}>
                            {getPiNumberCircle(noteRating, 20)}
                        </Text>

                    </Flex>

                </Stack>
            </Box>
        </Box>
    )
}

export default FocusedNoteCard