import React, { useState } from 'react'
import { Flex, Text } from '@chakra-ui/react'
import { MdExpandLess, MdExpandMore } from "react-icons/md";


function SectionTitle(props) {
    // State
    const [isExpanded, setIsExpanded] = useState(false)

    const expandHandler = () => {
        setIsExpanded(!isExpanded)
        props.updateParent(isExpanded)
    }

    

    return (
        <Flex
            className='section-title'
            alignItems="center"
            justifyContent="center"
            bg={"gray.100"}
            cursor={"pointer"}
            onClick={expandHandler}
        >
            <Text fontWeight={"bold"} py={2} fontSize={"lg"} textAlign={"center"} flex={1}>
                {props.sectionTitle}
            </Text>
            <Text ml={"auto"} cursor={"pointer"} mx={4} onClick={expandHandler}>

                {!isExpanded ? (
                    <MdExpandLess size={30} />
                ) : (
                    <MdExpandMore size={30} />
                )}

            </Text>
        </Flex>
    )
}

export default SectionTitle