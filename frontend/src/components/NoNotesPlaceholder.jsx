import React from "react"
import { Flex, Box, Stack, Button, Text } from "@chakra-ui/react"
import { TbMoodSad } from "react-icons/tb"
import { useNavigate } from 'react-router-dom'

function NoNotesPlaceholder() {

    const navigate = useNavigate()

    // Handle redirect to /addnote if no note available
    const handleRedirectAddnote = () => {
        navigate('/addnote')
    }

    return (
        <Flex
            justify="center"
            align="center"
            direction="column"
            gap={4}
            p={10}
            border={10}
            borderColor="black"
            borderRadius="sm"
            boxShadow="md" 
        >
            {/* Text and Icon */}
            <Flex justify="center" align="center" fontSize="lg" pb={5}>
                <Text>No notes available . . .</Text>
                <TbMoodSad size={25} style={{ marginLeft: '8px' }} />
            </Flex>

            {/* Add Note Button */}
            <Button size="sm" onClick={handleRedirectAddnote}>
                Add Note
            </Button>
        </Flex>
    )
}

export default NoNotesPlaceholder