import { useContext, useEffect, useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { Button, Box, Container, Flex, Text, HStack, VStack, Separator, Blockquote, Popover, Portal, Input, Group } from '@chakra-ui/react'
import { Link, useNavigate } from 'react-router-dom';
import { FaRegPlusSquare, FaList } from "react-icons/fa";
import { IoIosSettings } from "react-icons/io";
import { MdLogin, MdLogout } from "react-icons/md";
import { Avatar } from "@/components/ui/avatar"
import {
  DrawerActionTrigger,
  DrawerBackdrop,
  DrawerBody,
  DrawerCloseTrigger,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerRoot,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Toaster, toaster } from "@/components/ui/toaster"
import { Switch } from "@chakra-ui/react"
import { Checkbox } from "@/components/ui/checkbox"
import { ErrorContext } from "../context/errorContext";
import { logout, updateUser } from "../features/user/userSlice";
import { updateFilter, updateUniqueGroupNames, logoutFilter } from '../features/filter/filterSlice'
import apiRequest from "../lib/apiRequest";



const Navbar = () => {
  // Navigate Hook
  const navigate = useNavigate()
  const dispatch = useDispatch()

  // Manage local States
  const [message, setMessage] = useState(''); // Store the success message here
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);  // Track the drawer open state
  const [groupTitle, setGroupTitle] = useState(""); // State to track the input value

  // Redux States
  const { user } = useSelector((state) => state.user);
  const { currentFilter, allUniqueGroups } = useSelector(state => state.filter)

  const { currentError, updateError, errorToaster } = useContext(ErrorContext);


  // Logout Handler
  const handleLogout = async () => {
    try {
      // POST request to API logout endpoint
      const res = await apiRequest.post("/auth/logout", {})
      console.log("RES:  ", res.data.message)

      // Store the message in state
      setMessage(res.data.message)

      // Trigger toaster and delay navigation
      setTimeout(() => {
        // Log the user out by calling the logout and logoutFilter action from the redux slicers (Reset filter and user states)
        dispatch(logout());
        dispatch(logoutFilter());

      }, 2000)  // Delay for 2s to ensure toaster shows

    } catch (err) {
      console.log(err)
      // Handle error and set error state
      setError(err.response?.data?.message || "An error occurred");
      // Set Toaster
      toaster.create({
        description: err.response?.data?.message + ". Try again.",
        type: "error",
      })
    }
  }

  // Show the toaster after successful action (logout/save settings)
  useEffect(() => {
    if (message) {
      Promise.resolve().then(() => {
        toaster.create({
          description: message,
          type: "success",
        });
      });

      // Clear the message after showing it
      setMessage('')
    }
  }, [message]); // This will trigger when message is updated


  // Settings Handler
  const handleSaveSettings = async () => {
    setIsDrawerOpen(false); // Close the drawer after saving
    setIsLoading(true)

    const updatedDatas = {
      settings: user.settings,
    };

    try {
      // PUT request to API user endpoint
      const res = await apiRequest.put(`user/${user.id}`, {
        settings: user.settings,
      })
      console.log("RES:  ", res.data.message, res.data)

      // Call the updateUser function to update state and localStorage
      dispatch(updateUser(updatedDatas));

      // Store the message in state
      // setMessage(res.data.message)
      setMessage("Update Settings successful")

      // Redirect to note page
      setTimeout(() => {
        setIsLoading(false)
        // Navigate to note page after toaster is shown
        navigate("/note");
      }, 2000);  // Delay for 2s to ensure toaster shows

    } catch (err) {
      console.error("Error updating user settings: ", err);

      await updateError(err.response?.data?.message || "Error while fetching notes")
      await errorToaster(err.response?.data?.message || "Error while fetching notes")

      // Check if cookie token is expired (Unauthorized)
      if (err.response?.data?.status == 401) {
        // Delay navigation to show toast
        setTimeout(() => {
          // Log the user out by calling the logout action from the redux slicer (Reset state)
          dispatch(logout());
          dispatch(logoutFilter())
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

  // Spotlight Handler
  const handleSpotlightChange = async ({ key, value }) => {
    event.preventDefault();   // Prevent default behavior
    event.stopPropagation();  // Stop event from bubbling

    // Modify the value based on the key
    let oldValue = user.settings.spotlight;
    let newValue = value;

    // Check if the key is spotlight and modify value (append to array for example)
    if (Array.isArray(oldValue)) {
      // If the value exists in the array, remove it, otherwise add it
      if (oldValue.includes(value)) {
        // Remove the value if it already exists
        newValue = oldValue.filter(item => item !== value);
      } else {
        // Add the value if it does not exist
        newValue = [...oldValue, value];
      }
    } else {
      // If oldValue is not an array, make it an array with the new value
      newValue = [value];
    }

    dispatch(updateUser({
      settings: {
        ...user.settings,
        spotlight: newValue
      }
    }));
  };


  // Add Note Group Handler
  const handleAddNoteGroup = async () => {
    console.log("Handle Add Note Group")
    if (groupTitle.trim()) { // Ensure input is not empty or just whitespace
      // Update the state by appending the new group (if not already present)
      dispatch(updateUniqueGroupNames(groupTitle));
      setGroupTitle(""); // Clear input field after adding
    }
  };


  // Select Note Group Handler
  const handleSelectNoteGroup = async (event) => {
    if (event.target.innerHTML === "All Groups") {
      dispatch(updateFilter({ filterName: "group", updatedData: [] }))
      navigate("/note")
    }
    else {
      dispatch(updateFilter({ filterName: "group", updatedData: [event.target.innerHTML] }))
      navigate("/note")
    }
  };



  return (
    <Container
      maxW={"1140px"}
      h={{ base: "65px", sm: "65px" }}
      pl={0}
      pr={4}
      bg="gray.200"
      // bg="white"
      opacity={1}
    >

      <Flex h={16}
        alignItems={'center'}
        justifyContent={'space-between'}
      // flexDir={{ base: "column", sm: "row" }}
      >

        {/* Drawer for Navigation Menu */}
        <DrawerRoot size={"xs"} placement={"start"} trapFocus={false}>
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
                onClick={(e) => { handleSelectNoteGroup(e) }}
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
                    onClick={(e) => { handleSelectNoteGroup(e) }}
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
                            onClick={() => { handleAddNoteGroup() }}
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
        </DrawerRoot>

        <Text
          fontSize={{ base: "24pt", sm: "36pt" }}
          fontWeight={"bold"}
          textTransform={'uppercase'}
          textAlign={'center'}
        >
          <Link color={'black'} to='/'> Notery</Link>
        </Text>

        <HStack spacing={0} alignItems={'center'} gap={0}>
          {/* Conditionally render Login or Logout based on user */}
          {user ? (
            <>
              {/* Add note for base (mobile) screens */}
              <Box display={{ base: "inline", sm: "none" }} px={0}>
                <Link to={"/addnote"} px={0}>
                  <Button variant="ghost" size="md" px={0}>
                    <FaRegPlusSquare />
                  </Button>
                </Link>
              </Box>

              {/* Add note for sm and above */}
              <Box display={{ base: "none", sm: "inline" }}>
                <Link to={"/addnote"}>
                  <Button variant="ghost" size="md">
                    <FaRegPlusSquare />
                    Add Note
                  </Button>
                </Link>
              </Box>

              {/* Logout for base (mobile) screens */}
              <Box display={{ base: "inline", sm: "none" }} px={0}>
                <Button variant={"ghost"} size={{ base: "md", sm: "md" }} px={0} onClick={() => { handleLogout() }}>
                  <MdLogout />
                </Button>
              </Box>

              {/* Logout for sm and above */}
              <Box display={{ base: "none", sm: "inline" }}>
                <Button variant={"ghost"} size={{ base: "sm", sm: "md" }} onClick={() => { handleLogout() }}>
                  <MdLogout />
                  Logout
                </Button>
              </Box>

              {/* Settings Drawer */}
              <DrawerRoot isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)}>
                <DrawerBackdrop />
                <DrawerTrigger px={0} asChild>
                  <Button variant={"ghost"} size={{ base: "md", sm: "md" }} onClick={() => setIsDrawerOpen(true)}>
                    <IoIosSettings />
                  </Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Settings</DrawerTitle>
                  </DrawerHeader>
                  <DrawerBody>
                    <VStack gap={"5"} alignItems={"left"}>
                      <Separator />
                      <Text fontWeight={"bold"}>
                        A
                      </Text>
                      <Switch.Root>
                        <Switch.HiddenInput />
                        <Switch.Label>Label</Switch.Label>
                        <Switch.Control>
                          <Switch.Thumb />
                        </Switch.Control>
                      </Switch.Root>

                      <Separator />
                      <Text fontWeight={"bold"}>
                        Notes Spotlight
                      </Text>
                      <Blockquote.Root>
                        <Blockquote.Content>
                          Select which notes should be included in the Notes Spotlight based on their rating.
                        </Blockquote.Content>
                      </Blockquote.Root>

                      {user && user.settings && user.settings.spotlight && (
                        <HStack gap="5">
                          {["1", "2", "3", "4", "5"].map((value) => (
                            <Checkbox
                              key={value}
                              checked={user.settings.spotlight.includes(value) ? true : false}
                              onClick={() => handleSpotlightChange({ key: "spotlight", value })}
                            >
                              {value}
                            </Checkbox>
                          ))}
                        </HStack>
                      )}

                      <Separator />
                      <Text fontWeight={"bold"}>
                        Setting 3
                      </Text>
                      <Blockquote.Root>
                        <Blockquote.Content>
                          Select
                        </Blockquote.Content>
                      </Blockquote.Root>

                    </VStack>
                  </DrawerBody>
                  <DrawerFooter>
                    <DrawerActionTrigger asChild>
                      <Button variant="outline" onClick={() => setIsDrawerOpen(false)}>Cancel</Button>
                    </DrawerActionTrigger>
                    <Button onClick={() => { handleSaveSettings() }}>Save</Button>
                  </DrawerFooter>
                  <DrawerCloseTrigger />
                </DrawerContent>
              </DrawerRoot>

              {/* User profile image/link */}
              <Link to={"/user"}>
                <Avatar
                  name="ProfileIcon"
                  src={user.profileImage}
                />
              </Link>

            </>
          ) : (
            <>
              {/* Login for base (mobile) screens */}
              <Box display={{ base: "inline", sm: "none" }} px={0}>
                <Link to={"/login"} px={0}>
                  <Button variant={"ghost"} size={{ base: "md", sm: "md" }} px={0} >
                    <MdLogin />
                  </Button>
                </Link>
              </Box>

              {/* Login for sm and above */}
              <Box display={{ base: "none", sm: "inline" }}>
                <Link to={"/login"}>
                  <Button variant={"ghost"} size={{ base: "sm", sm: "md" }} >
                    <MdLogin />
                    Login
                  </Button>
                </Link>
              </Box>
            </>
          )}

        </HStack>

        <Toaster></Toaster>

      </Flex>
    </Container >

  )
}

export default Navbar