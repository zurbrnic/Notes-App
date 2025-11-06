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
import { updateFilter, updateUniqueGroupNames, logoutFilter } from '../features/filter/filterSlice'
import { handleSpotlightChangeHelper, handleSaveSettingsHelper } from "../lib/handlerSettingsDrawer";
import { handlerLogoutHelper } from "../lib/handlerLogout";


const Navbar = () => {
  // Navigate Hook
  const navigate = useNavigate()
  const dispatch = useDispatch()

  // Manage local States
  const [message, setMessage] = useState(''); // Store the success message here
  const [error, setError] = useState("");

  // Redux States
  const { user } = useSelector((state) => state.user);
  const { currentFilter, allUniqueGroups } = useSelector(state => state.filter)

  const { currentError, updateError, errorToaster } = useContext(ErrorContext);

  // Custom hooks

  // Logout Handler
  const handleLogout = async () => {
    handlerLogoutHelper(dispatch, logoutFilter, setMessage, setError)
  }

  
  
  // Settings Handler
  const handleSaveSettings = async () => {
    handleSaveSettingsHelper({ user, dispatch, navigate, setMessage, updateError, errorToaster })
  }
  
  // Spotlight Handler
  const handleSpotlightChange = ({ key, value }) => {
    handleSpotlightChangeHelper({ user, key, value, dispatch })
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