import { useCallback, useContext, useEffect, useState, memo } from "react"
import { useSelector, useDispatch } from "react-redux"
import { Button, Box, Container, Flex, Text, HStack } from '@chakra-ui/react'
import { Link, useNavigate } from 'react-router-dom';
import { Avatar } from "@/components/ui/avatar"
import { Toaster, toaster } from "@/components/ui/toaster"
import SettingsDrawer from "./SettingsDrawer";
import NoteGroupsDrawer from "./NoteGroupsDrawer";
import AuthButtonsNavbar from "./AuthButtonsNavbar"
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
  const handleAddNoteGroup = useCallback((groupTitle) => {
    if (groupTitle.trim()) { // Ensure input is not empty or just whitespace
      dispatch(updateUniqueGroupNames(groupTitle));
    }
  },
    [dispatch]
  );


  // Select Note Group Handler
  const handleSelectNoteGroup = useCallback((group) => {
    const updatedData = group ? [group] : [];
    dispatch(updateFilter({ filterName: "group", updatedData }))
    navigate("/note")
  },
    [dispatch, navigate]
  );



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
        <NoteGroupsDrawer
          allUniqueGroups={allUniqueGroups}
          currentFilter={currentFilter}
          onSelect={handleSelectNoteGroup}
          onAdd={handleAddNoteGroup}
        />

        <Text
          fontSize={{ base: "24pt", sm: "36pt" }}
          fontWeight={"bold"}
          textTransform={'uppercase'}
          textAlign={'center'}
        >
          <Link color={'black'} to='/'> Notery</Link>
        </Text>

        <HStack spacing={0} alignItems={'center'} gap={0}>

          <AuthButtonsNavbar user={user} onLogout={handleLogout} />

          <SettingsDrawer
            user={user}
            onChange={handleSpotlightChange}
            onSave={handleSaveSettings}
          />

          {user && (
            <Link to={"/user"}>
              <Avatar
                name="ProfileIcon"
                src={user.profileImage}
              />
            </Link>
          )}
        </HStack>

        <Toaster></Toaster>

      </Flex>
    </Container >

  )
}

export default Navbar