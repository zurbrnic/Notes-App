import React, { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { Fieldset, Button, Box, Container, Stack, Input, Textarea, Flex, Text, HStack } from '@chakra-ui/react'
import { Toaster, toaster } from "@/components/ui/toaster"
import { Field } from "@/components/ui/field"
import { Radio, RadioGroup } from "@/components/ui/radio"
import { clearEditNote, fetchNotes } from '../features/filter/filterSlice'

import apiRequest from '../lib/apiRequest'


function UpdateNotePage() {

    // Initialize useNavigate to navigate programmatically
    const navigate = useNavigate()
    const dispatch = useDispatch()

    // Redux States
    const { editNote } = useSelector((state) => state.filter)


    // State to manage form fields
    const [classColor, setClassColor] = useState(editNote ? editNote.color : "")
    const [group, setGroup] = useState(editNote ? editNote.group : "")
    const [classInput, setClassInput] = useState(editNote ? editNote.className : "")
    const [title, setTitle] = useState(editNote ? editNote.title : "")
    const [abstract, setAbstract] = useState(editNote ? editNote.abstract : "")
    const [text, setText] = useState(editNote ? editNote.text : "")
    const [tags, setTags] = useState(editNote ? editNote.tags : "")
    const [rating, setRating] = useState(editNote ? editNote.rating : "")

    // States to handle update note
    const [error, setError] = useState("")
    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)


    // useEffect to check if selectedEditNote state is not undefined
    useEffect(() => {
        if (!editNote) {
            navigate("/note")
        }
    }, [editNote])


    // Cancel Handler
    const cancelNoteHandler = () => {
        console.log("cancel note")
        dispatch(clearEditNote())
        navigate("/note")
    }


    // Update Note Handler
    const updateNoteHandler = async () => {
        console.log("Update Note")
        if (!editNote) return

        setIsLoading(true)
        setError("")

        try {
            // PUT to update note endpoint
            const res = await apiRequest.put(`note/${editNote.noteId}`, {
                group: group,
                class: classInput,
                color: classColor,
                title: title,
                abstract: abstract,
                text: text,
                tags: Array.isArray(tags) ? tags : tags.split(/[\s,]+/),
                rating: rating,
            })
            console.log("RES PUT:  ", res)

            // Store the message in state
            setMessage(res.data.message);

            // Trigger refetch of notes from the database
            dispatch(fetchNotes()) // refetch all notes
            dispatch(clearEditNote())


            // Trigger toaster and delay navigation for toaster display
            setTimeout(() => {
                setIsLoading(false)
                navigate("/note")
            }, 2000)

        } catch (err) {
            console.log(err)
            // Handle error and set error state
            setError(err.response?.data?.message || "An error occurred while updating note");
            // Set Toaster
            toaster.create({
                description: err.response?.data?.message || "An error occurred while updating note",
                type: "error",
            })
            setIsLoading(false)
        }
    }

    // Show the toaster after successful note edit when "message" is updated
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
                        <Fieldset.Legend>Update Note</Fieldset.Legend>
                        <Fieldset.HelperText>
                            Adjust the desired fields and press "Update Note" to update the selected note in the collection:
                        </Fieldset.HelperText>
                    </Stack>

                    <Fieldset.Content>

                        <HStack>
                            <Field label="Group">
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

                        <Field label="Title">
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
                        <Button disabled={isLoading} type="submit" alignSelf="flex-start" onClick={() => updateNoteHandler()}>
                            Update Note
                        </Button>
                        <Button type="" variant="outline" alignSelf="flex-start" onClick={cancelNoteHandler}>
                            Cancel
                        </Button>
                    </HStack>
                </Fieldset.Root>

                <Toaster />

            </Flex>
        </Container >
    )
}

export default UpdateNotePage