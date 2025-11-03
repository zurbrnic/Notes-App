import React from 'react'
import { Button, Card, Box, Container, Stack, Flex, Text, HStack } from '@chakra-ui/react'
import { Link } from 'react-router-dom'

import { RiDashboardFill } from "react-icons/ri"
import { TbFilterSearch } from "react-icons/tb"
import { MdNoteAdd, MdOutlineSecurity, MdPrivateConnectivity } from "react-icons/md"
import { FaSync } from "react-icons/fa"
import { BiSolidCustomize } from "react-icons/bi"


const HomePage = () => {
  return (
    <>
      <Flex
        w={"100%"}
        className='homepage-overview-element'
        h={{ base: "auto", md: "90vh" }}
        justify="center"
        align="center"
        direction="column"
        gap={2}
      >
        <Flex
          className='homepage-app-description'
          justify="center"
          align="center"
          direction="column"
          gap={2}
          px={4}
          w={"60%"}
        >

          <Text fontSize={{base: "3xl", sm:"5xl"}} fontWeight={"bold"} textAlign={"center"}>
            Whats NOTERY?
          </Text>
          <Text textAlign={"center"} fontSize={{base: "md", sm:"lg"}} lineHeight={1.6} letterSpacing={".4px"} whiteSpace={"normal"} noOfLines={2}>
            Organise your notes in an easy and convenient way.
            Notery is your personal digital assistant for organizing and capturing the ideas that matter most.
            Whether you're brainstorming, organizing tasks, or keeping track of your thoughts, Notery helps you stay on top of it all with ease and style.
            With a sleek, user-friendly design and powerful features, Notery lets you manage your notes in a way that suits your needs.
          </Text>
          <Link to={"/note"}>
            <Button m={4}>
              Get started
            </Button>
          </Link>
        </Flex>
      </Flex>

      <Flex
        className='homepage-overview-element'
        h={{ base: "auto", md: "100%" }}
        bg={"gray.100"}
        direction={"column"}
        pb={"50px"}
      >
        <Flex justify={"center"} align={"center"} p={4}>
          <Text fontSize={"4xl"} fontWeight={"bold"}>
            Features
          </Text>
        </Flex>
        <Flex
          className='homepage-features-holder'
          p={4}
          justifyContent={"center"}
          wrap="wrap"
          gap={6}
        >
          <Card.Root w={"300px"} borderRadius={15}>
            <Card.Body gap="2">
              <RiDashboardFill size={40}></RiDashboardFill>
              <Card.Title mt="2">Effortless Organization</Card.Title>
              <Card.Description>
                Categorize your notes with groups, classes and custom tags, making it easier to find and manage your content
              </Card.Description>
            </Card.Body>
            <Card.Footer justifyContent="flex-end">
            </Card.Footer>
          </Card.Root>

          <Card.Root w={"300px"} borderRadius={15}>
            <Card.Body gap="2">
              <TbFilterSearch size={40}></TbFilterSearch>
              <Card.Title mt="2">Search and Filter</Card.Title>
              <Card.Description>
                Find what you're looking for in seconds with search feature. Filter by group, tags or class for quick access to specific topics or themes.
              </Card.Description>
            </Card.Body>
            <Card.Footer justifyContent="flex-end">
            </Card.Footer>
          </Card.Root>

          <Card.Root w={"300px"} borderRadius={15}>
            <Card.Body gap="2">
              <MdNoteAdd size={40}></MdNoteAdd>
              <Card.Title mt="2">Quick and Easy Note Creation</Card.Title>
              <Card.Description>
                Creating new notes is as simple as clicking a button. Start typing right away — all in one seamless process
              </Card.Description>
            </Card.Body>
            <Card.Footer justifyContent="flex-end">
            </Card.Footer>
          </Card.Root>

          <Card.Root w={"300px"} borderRadius={15}>
            <Card.Body gap="2">
              <MdPrivateConnectivity size={40}></MdPrivateConnectivity>
              <Card.Title mt="2">Secure and Private</Card.Title>
              <Card.Description>
                Rest easy knowing your notes are safe and protected
              </Card.Description>
            </Card.Body>
            <Card.Footer justifyContent="flex-end">
            </Card.Footer>
          </Card.Root>

          <Card.Root w={"300px"} borderRadius={15}>
            <Card.Body gap="2">
              <FaSync size={40}></FaSync>
              <Card.Title mt="2">Cross-Device Sync</Card.Title>
              <Card.Description>
                Your notes are always with you, synced seamlessly across all your devices
              </Card.Description>
            </Card.Body>
            <Card.Footer justifyContent="flex-end">
            </Card.Footer>
          </Card.Root>

          <Card.Root w={"300px"} borderRadius={15}>
            <Card.Body gap="2">
              <BiSolidCustomize size={40}></BiSolidCustomize>
              <Card.Title mt="2">Customizable Experience</Card.Title>
              <Card.Description>
                Choose from various themes, fonts, and layouts to make your notes feel just right
              </Card.Description>
            </Card.Body>
            <Card.Footer justifyContent="flex-end">
            </Card.Footer>
          </Card.Root>


        </Flex>
      </Flex>
    </>
  )
}

export default HomePage