import { memo, useState } from 'react'
import {
    DrawerBackdrop,
    DrawerBody,
    DrawerCloseTrigger,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerRoot,
    DrawerTitle,
    DrawerTrigger
} from "@/components/ui/drawer";
import { Button, Box, Separator, Text, Portal, Group, Input, Popover} from '@chakra-ui/react';
import { FaList } from 'react-icons/fa';


const NoteGroupsDrawer = memo(({ allUniqueGroups, currentFilter, onSelect, onAdd }) => {
    const [groupTitle, setGroupTitle] = useState("");

    const handleAdd = () => {
        if (groupTitle.trim()) {
            onAdd(groupTitle);
            setGroupTitle("");
        }
    };

    return (
        <>
            {/* Drawer for Navigation Menu */}
            < DrawerRoot size={"xs"} placement={"start"} trapFocus={false} >
                <DrawerBackdrop />
                <DrawerTrigger asChild>
                    <Button variant={"ghost"} size={{ base: "sm", sm: "md" }}>
                        <FaList />
                    </Button>
                </DrawerTrigger>
                <DrawerContent>
                    <DrawerHeader>
                        <DrawerTitle>Note Groups</DrawerTitle>
                    </DrawerHeader>
                    <DrawerBody>
                        <Box
                            bg={!currentFilter?.group ? "gray.200" : "transparent"}
                            pt={2}
                            pb={2}
                            cursor={"pointer"}
                            _hover={{ bg: "gray.100" }}
                            onClick={() => onSelect(null)}
                        >
                            All Groups
                        </Box>

                        <Separator py={2}></Separator>

                        {allUniqueGroups && allUniqueGroups.length > 0 ? (

                            allUniqueGroups.map((groups) => (
                                <Box
                                    // bg={"gray.200"}
                                    bg={currentFilter?.group?.[0] === groups ? "gray.200" : "transparent"}
                                    py={2}
                                    key={groups}
                                    cursor={"pointer"}
                                    _hover={{ bg: "gray.100" }}
                                    onClick={() => onSelect(groups)}
                                >
                                    {groups}
                                </Box>
                            ))

                        ) : (
                            <Text>No groups available.</Text> // Display a message if there are no groups
                        )}

                        {/* Add Note Group Popover */}
                        <Popover.Root >
                            <Popover.Trigger asChild>
                                <Button
                                    m={10}
                                >
                                    Add new group
                                </Button>
                            </Popover.Trigger>
                            <Portal>
                                <Popover.Positioner>
                                    <Popover.Content>
                                        <Popover.Arrow />
                                        <Popover.Body>
                                            <Popover.Title fontWeight="medium">Title of new Note Group</Popover.Title>
                                            <Text my="4">
                                                Define a Title of the new Note Group:
                                            </Text>

                                            <Group attached w="full" maxW="sm">
                                                <Input
                                                    onChange={(e) => setGroupTitle(e.target.value)} // Update the state with input value
                                                    placeholder="Group Title"
                                                />
                                                <Button
                                                    bg="bg.subtle"
                                                    variant="outline"
                                                    onClick={handleAdd}
                                                >
                                                    Add
                                                </Button>
                                            </Group>
                                        </Popover.Body>
                                    </Popover.Content>
                                </Popover.Positioner>
                            </Portal>
                        </Popover.Root>
                    </DrawerBody>
                    <DrawerFooter></DrawerFooter>
                    <DrawerCloseTrigger />
                </DrawerContent>
            </DrawerRoot >
        </>
    )
});

export default NoteGroupsDrawer