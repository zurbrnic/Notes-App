import React, { useState } from 'react'
import { Box, Flex, Button, Text, HStack } from '@chakra-ui/react'
import {
    DialogActionTrigger,
    DialogBody,
    DialogCloseTrigger,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogRoot,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Tag } from "@/components/ui/tag"
import DeleteNotePopup from './DeleteNotePopup'



// Memoize static components to avoid unnecessary re-renders
// Dialog Header
const MemoizedDialogHeader = React.memo(({ selNote }) => (
    <DialogHeader>
        <Flex
            alignItems="center"
            justifyContent="space-between"
            flexDir={{ base: "column", sm: "row" }}
            height={{ base: "60px", sm: "50px" }}
            px={4}
            py={2}
            border="1px"
            borderColor="black"
            borderRadius="md"
            bg={selNote.color || "grey.100"}  // Using color prop
            opacity={0.9}
        >
            <DialogTitle>{selNote.title}</DialogTitle>
        </Flex>
    </DialogHeader>
));

// Dialog Body
const MemoizedDialogBody = React.memo(({ selNote }) => (
    <DialogBody>
        <Flex direction={"column"} px={4}>
            <Text mb={2}><strong>Class:</strong> {selNote.class}</Text>
            <Text mb={2}><strong>Date:</strong> {new Date(selNote.createdAt).toLocaleString()}</Text>
            <Text mb={2}><strong>Rating:</strong> {selNote.rating}</Text>
            <Box borderBottom="1px solid" borderColor="gray.300" mb={2} />
            <Text pb={4}><strong>Note:</strong></Text>
            <Text whiteSpace="pre-wrap">{selNote.text}</Text>
            <Box borderBottom="1px solid" borderColor="gray.300" my={2} />
            <Flex pt={4}>
                {selNote.tags[0] !== "" ? (
                    selNote.tags.map((item, index) => (
                        <Tag key={item + index} size={"md"} mx={2} my={1}>
                            {item}
                        </Tag>
                    ))
                ) : (
                    <Text fontSize={"sm"}>No tags available</Text>
                )}
            </Flex>
            <Box borderBottom="1px solid" borderColor="gray.300" py={4} />
        </Flex>
    </DialogBody>
))

// Footer
const MemoizedDialogFooter = React.memo(({ selNote, closeDialog }) => (
    <DialogFooter>
        <HStack w={"100%"}>
            <DeleteNotePopup noteId={selNote._id} closeDialog={closeDialog}></DeleteNotePopup>
            <DialogActionTrigger asChild>
                <Button variant="outline" size={"xs"} ml={"auto"} onClick={closeDialog}>
                    Close
                </Button>
            </DialogActionTrigger>
        </HStack>
    </DialogFooter>
))

// Note Dialog
function NoteDialog({ selNote, dialogOpen, closeDialog }) {
    return (
        <>
            <DialogRoot open={dialogOpen} onClose={closeDialog} size="lg" loseOnInteractOutside>
                <DialogContent>
                    <MemoizedDialogHeader selNote={selNote} />
                    <MemoizedDialogBody selNote={selNote} />
                    <MemoizedDialogFooter closeDialog={closeDialog} selNote={selNote} />
                    <DialogCloseTrigger onClick={closeDialog} />
                </DialogContent>
            </DialogRoot>
        </>
    )
}

export default NoteDialog