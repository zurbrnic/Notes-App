import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Stack, HStack,
  Flex,
  Container,
  Fieldset,
  Button,
  Input,
  Text,
  Link,
  Image,
  SimpleGrid,
} from '@chakra-ui/react'
import {
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverRoot,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Field } from "@/components/ui/field"
import { Avatar } from "@/components/ui/avatar"
import { useNavigate } from 'react-router-dom'
import { Toaster, toaster } from "@/components/ui/toaster"
import { updateUser } from '../features/user/userSlice'
import apiRequest from '../lib/apiRequest'


const UserPage = () => {
  // Initialize useNavigate to navigate programmatically
  const navigate = useNavigate()
  const dispatch = useDispatch()

  // Redux States
  const { user } = useSelector((state) => state.user);


  // States
  const [profileImg, setProfileImg] = useState(user.profileImage)
  const [error, setError] = useState("")
  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [country, setCountry] = useState(user.country)
  const [message, setMessage] = useState('') // Store the success message here
  const [isLoading, setIsLoading] = useState(false)



  // List of available profile images
  const avatarImages = [
    "https://plus.unsplash.com/premium_photo-1723519383058-e4abe8a0d109?q=80&w=3570&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1725882393508-6652bd21b22c?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1726065809961-bbfd67737399?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1724127902295-b2f5ba9a2b20?q=80&w=2128&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1726109360029-512f940b005c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://plus.unsplash.com/premium_photo-1673603988651-99f79e4ae7d3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  ]

  // Function to handle profile image selection
  const handleProfileImageSelect = (imageUrl) => {
    setProfileImg(imageUrl); // Update the profile image source
  }


  // Update Handler
  const handleUpdate = async () => {
    console.log("update profile")
    setIsLoading(true)

    try {
      // Create an object with the updated user data
      const updatedData = {
        profileImage: profileImg,
        name,
        email,
        country,
      };

      // PUT request to API login endpoint
      const res = await apiRequest.put(`user/${user.id}`, {
        profileImage: updatedData.profileImage,
        name: updatedData.name,
        email: updatedData.email,
        country: updatedData.country,
      })
      console.log("RES:  ", res.data)

      // Call the updateUser redux action to update redux state
      await dispatch(updateUser(updatedData));

      // Store the message in state
      // setMessage(res.data.message)
      setMessage("Updating Profile Successful")

      // Redirect to note page
      setTimeout(() => {
        setIsLoading(false)
        // Navigate to note page after toaster is shown
        navigate("/note");
      }, 2000);  // Delay for 2s to ensure toaster shows

    } catch (err) {
      console.error("Error updating user: ", err);
      // Handle error and set error state
      setError(err.response?.data?.message || "An error occurred");
      // Set Toaster
      toaster.create({
        description: err.response?.data?.message + ". Try again.",
        type: "error",
      })
      setIsLoading(false)
    }
  }

  // Show the toaster after successful registration
  useEffect(() => {
    if (message) {
      toaster.create({
        description: message,
        type: "success",
      })

      // Clear the message after showing it
      setMessage('')
    }
  }, [message]); // This will trigger when message is updated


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
          maxW="lg"
          p={10}
          border={10}
          borderColor="black"
          borderRadius="md"
          boxShadow="lg"
        >
          <Stack>
            <Fieldset.Legend>Profile</Fieldset.Legend>
            <Fieldset.HelperText>
              <HStack justifyContent={"space-between"}>
                <Text>
                  You can change your profile info here
                </Text>

                <PopoverRoot>
                  <PopoverTrigger>
                    {/* <Button variant="plain"> */}
                    <Avatar size={"2xl"} name="ProfileImage" src={profileImg} cursor="pointer" />
                    {/* </Button> */}
                  </PopoverTrigger>
                  <PopoverContent>
                    <PopoverArrow />
                    <PopoverBody>
                      <PopoverTitle fontWeight="medium">Select Profile Image</PopoverTitle>
                      <Text my="4">
                      </Text>
                      <SimpleGrid columns={3} spacing={4} gap={4}>
                        {avatarImages.map((imageUrl, index) => (
                          <Image
                            key={index}
                            src={imageUrl}
                            alt={`Avatar ${index + 1}`}
                            boxSize="80px"
                            objectFit="cover"
                            borderRadius="full"
                            cursor="pointer"
                            onClick={() => handleProfileImageSelect(imageUrl)}
                            _hover={{ opacity: 0.8 }}
                          />
                        ))}
                      </SimpleGrid>
                    </PopoverBody>
                  </PopoverContent>
                </PopoverRoot>
              </HStack>
            </Fieldset.HelperText>
          </Stack>

          <Fieldset.Content>
            <Field label="Name">
              <Input name="name" defaultValue={user.name} onChange={(e) => setName(e.target.value)} />
            </Field>

            <Field label="Email address">
              <Input name="email" type="email" defaultValue={user.email} onChange={(e) => setEmail(e.target.value)} />
            </Field>

            <Field label="Country">
              <Input name="country" defaultValue={user.country} onChange={(e) => setCountry(e.target.value)} />
            </Field>
          </Fieldset.Content>

          <Button disabled={isLoading} type="submit" alignSelf="flex-start" onClick={() => handleUpdate()}>
            Update Profile
          </Button>
        </Fieldset.Root>

        <Toaster></Toaster>

      </Flex>
    </Container>
  )
}

export default UserPage