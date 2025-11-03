import React from 'react'
import { Button, Container, Flex, Text, HStack } from '@chakra-ui/react'
import { Link } from 'react-router-dom';



const Subbar = (props) => {
  return (
    <Container
      maxW={"1140px"}
      pl={0} pr={4}
      bg="gray.100"
      opacity={0.9}
      position="sticky"
      zIndex={997}
      top={{ base: "68px", sm: "68px" }}
      h={"40px"}
    >
      <Flex
        h={10}
        alignItems="center"
        justifyContent="space-between"  // This ensures the items are spaced correctly
        flexDir={{ base: "column", sm: "row" }}
        w="100%" // Ensure the Flex takes full width
      >
        <Flex
          flex={1} // This makes the text area take up remaining space
          justifyContent="center"  // Horizontally centers the text
        >
          <Text
            fontSize={{ base: "14pt", sm: "18pt" }}
            // fontWeight={"bold"}
            textTransform={"uppercase"}
            textAlign={"center"}
          >
            {/* <Link color={"black"}>Name of Note group</Link> */}
            <Link color={"black"}>{props.title}</Link>
          </Text>
        </Flex>
      </Flex>
    </Container>

  )
}

export default Subbar