import React, { useState, useEffect, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Fieldset, Button, Box, Container, Stack, Input, Textarea, Flex, Text, HStack } from '@chakra-ui/react'
import { Toaster, toaster } from "@/components/ui/toaster"
import { Field } from "@/components/ui/field"
import { Radio, RadioGroup } from "@/components/ui/radio"
import { useUser } from '../context/userContext'
import { ErrorContext } from '../context/errorContext'
import { fetchNotes } from '../features/filter/filterSlice'

import apiRequest from '../lib/apiRequest'

function AddNotePage() {

  // Context
  const { user, logout } = useUser();
  const { currentError, updateError, errorToaster } = useContext(ErrorContext)

  // Redux States
  const currentFilter = useSelector(state => state.filter)

  // Initialize useNavigate to navigate programmatically
  const navigate = useNavigate()
  const dispatch = useDispatch()

  // State to manage form fields
  const [classColor, setClassColor] = useState('green.200') // Initial color state
  // const [group, setGroup] = useState(currentFilter?.group?.[0] || {})
  const [group, setGroup] = useState(() => (currentFilter?.group?.[0] ?? ""));
  const [classInput, setClassInput] = useState('')
  const [title, setTitle] = useState('')
  const [abstract, setAbstract] = useState('')
  const [text, setText] = useState('')
  const [tags, setTags] = useState('')
  const [rating, setRating] = useState("1")

  // States to handle add note
  const [error, setError] = useState("")
  const [message, setMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)


  // Add Note Handler
  const addNoteHandler = async () => {
    console.log("Add Note")
    setIsLoading(true)
    setError("")
    console.log("Group Name : ", group)

    try {
      // POST to add note endpoint
      const res = await apiRequest.post("/note", {
        group: group,
        class: classInput,
        color: classColor,
        title: title,
        abstract: abstract,
        text: text,
        tags: tags.split(/[\s,]+/),
        rating: rating,
      })
      console.log("RES:  ", res.data)

      // Store the message in state
      setMessage(res.data.message)

      // Fetch the notes from the database via redux
      // refetchNotes();
      dispatch(fetchNotes())

      // Trigger toaster and delay navigation for toaster display
      setTimeout(() => {
        setIsLoading(false)
        navigate("/note")
      }, 2000)

    } catch (err) {

      console.log(err.response?.data?.message, "Error while fetching notes")

      await updateError(err.response?.data?.message || "Error while adding new note")
      await errorToaster(err.response?.data?.message || "Error while adding new note")

      // Check if cookie token is expired (Unauthorized)
      if (err.response?.data?.status == 401) {
        // Delay navigation to show toast
        setTimeout(() => {
          // Log the user out by calling the logout function from userContext (Reset state and local storage)
          logout();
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
          // Navigate to login page if cookie expired
          navigate("/")
        }, 2000)
      }
    }
  }

  // Show the toaster after successful note addition when "message" is updated
  useEffect(() => {
    if (message) {
      Promise.resolve().then(() => {

        toaster.create({
          description: message,
          type: "success",
        });
      });
      // Clear the message after showing it
      setMessage('');
    }
  }, [message])


  // Cancel Handler
  const cancelNoteHandler = () => {
    console.log("cancel note")
    navigate("/note")
  }


  // Reset Form Fields Handler
  const clearFormHandler = () => {
    console.log("clear input")
    setGroup('')
    setClassInput('')
    setTitle('')
    setAbstract('')
    setText('')
    setTags('')
    setRating("1")
    setClassColor('green.200') // Reset to the initial color
  }


  return (

    <Container maxW={"1140px"} px={4} >
      <Flex
        direction="column"
        justify="center"
        align="center"
        minHeight="100vh"
        p={10}
      >
        <Fieldset.Root
          size="lg"
          width={700}
          maxW={1000}
          p={10}
          border={10}
          borderColor="black"
          borderRadius="md"
          boxShadow="lg"
        >
          <Stack>
            <Fieldset.Legend>Add Note</Fieldset.Legend>
            <Fieldset.HelperText>
              Please fill in the fields to add a new note to the collection:
            </Fieldset.HelperText>
          </Stack>

          <Fieldset.Content>

            <HStack>
              <Field label="Group" required>
                <Input name="Group" value={group} onChange={(e) => setGroup(e.target.value)} />
              </Field>

              <Field label="Class" w="50%" >
                <Input name="Class" value={classInput} onChange={(e) => setClassInput(e.target.value)} />
              </Field>
              <Field label="Color" w="10">
                <Box>
                  <Flex align="center" >
                    <Box
                      p={4}
                      bg={classColor}
                      color="white"
                      borderRadius="md"
                      mr={4}
                    >

                    </Box>

                  </Flex>
                </Box>
              </Field>

            </HStack>

            <Box>
              <Text mb={2} fontSize={"10pt"}>Choose a color:</Text>
              <Box display="flex" gap={4} mb={2}>
                <Button
                  size={"sm"}
                  bg="green.200"
                  _hover={{ bg: 'green.300' }}
                  onClick={() => setClassColor('green.200')}
                >
                </Button>
                <Button
                  size={"sm"}
                  bg="blue.200"
                  _hover={{ bg: 'blue.300' }}
                  onClick={() => setClassColor('blue.200')}
                >
                </Button>
                <Button
                  size={"sm"}
                  bg="red.200"
                  _hover={{ bg: 'red.300' }}
                  onClick={() => setClassColor('red.200')}
                >
                </Button>
                <Button
                  size={"sm"}
                  bg="yellow.200"
                  _hover={{ bg: 'yellow.300' }}
                  onClick={() => setClassColor('yellow.200')}
                >
                </Button>
                <Button
                  size={"sm"}
                  bg="purple.200"
                  _hover={{ bg: 'purple.300' }}
                  onClick={() => setClassColor('purple.200')}
                >
                </Button>
                <Button
                  size={"sm"}
                  bg="cyan.200"
                  _hover={{ bg: 'cyan.300' }}
                  onClick={() => setClassColor('cyan.200')}
                >
                </Button>
                <Button
                  size={"sm"}
                  bg="teal.200"
                  _hover={{ bg: 'teal.300' }}
                  onClick={() => setClassColor('teal.200')}
                >
                </Button>
                <Button
                  size={"sm"}
                  bg="orange.200"
                  _hover={{ bg: 'orange.300' }}
                  onClick={() => setClassColor('orange.200')}
                >
                </Button>
                <Button
                  size={"sm"}
                  bg="orange.300"
                  _hover={{ bg: 'orange.400' }}
                  onClick={() => setClassColor('orange.300')}
                >
                </Button>
              </Box>
            </Box>

            <Field label="Title" required>
              <Input name="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            </Field>

            <Field label="Abstract">
              <Input name="Abstract" value={abstract} onChange={(e) => setAbstract(e.target.value)} />
            </Field>

            <Field label="Text">
              <Textarea
                height={100}
                variant="outline"
                placeholder="Note Text"
                value={text}
                onChange={(e) => setText(e.target.value)}
              >
              </Textarea>
            </Field>

            <Field label="Tags">
              <Input name="Tags" placeholder="Comma separated" value={tags} onChange={(e) => setTags(e.target.value)} />
            </Field>

            <Flex
              justify="center"    // Center horizontally
              align="center"      // Center vertically
            >
              <RadioGroup defaultValue={rating} p={4} onChange={(e) => setRating(e.target.value)}>
                <HStack gap="8">
                  <Radio value="1">1</Radio>
                  <Radio value="2">2</Radio>
                  <Radio value="3">3</Radio>
                  <Radio value="4">4</Radio>
                  <Radio value="5">5</Radio>
                </HStack>
              </RadioGroup>

            </Flex>

            <Field label="">
            </Field>

          </Fieldset.Content>
          <HStack>
            <Button disabled={isLoading} type="submit" alignSelf="flex-start" onClick={() => addNoteHandler()}>
              Add Note
            </Button>
            <Button type="" variant="outline" alignSelf="flex-start" onClick={cancelNoteHandler}>
              Cancel
            </Button>
            <Button variant="ghost" alignSelf="flex-start" ml="auto" onClick={clearFormHandler} >
              Clear Input
            </Button>
          </HStack>
        </Fieldset.Root>

        <Toaster />

      </Flex>
    </Container >
  )
}

export default AddNotePage