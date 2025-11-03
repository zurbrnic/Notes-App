import React, { useState, useEffect, useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { Fieldset, Button, Box, Container, Stack, Input, Flex, Text, HStack, VStack } from '@chakra-ui/react'
import { Field } from "@/components/ui/field"
import { Toaster, toaster } from "@/components/ui/toaster"
import { PasswordInput, } from "@/components/ui/password-input"
import { useForm } from "react-hook-form"
import apiRequest from '../lib/apiRequest';
import axios from 'axios';
import { useUser } from '../context/userContext';
import { SettingsContext } from '../context/settingsContext';


const LoginPage = () => {
  // States
  const [error, setError] = useState("");
  const [message, setMessage] = useState(''); // Store the success message here
  const [isLoading, setIsLoading] = useState(false);

  // Get the login function from context
  const { updateUser } = useUser();
  const { currentSettings, initializeSettings } = useContext(SettingsContext);

  // Initialize useNavigate to navigate programmatically
  const navigate = useNavigate()

  // Initialize form with react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // Handle Login 
  const onSubmit = handleSubmit(async (data) => {
    setIsLoading(true)
    setError("")

    const username = data.username
    const password = data.password

    try {
      // POST request to API login endpoint
      const res = await apiRequest.post("/auth/login", {
        username,
        password
      })
      console.log("RES:  ", res.data.message, res.data.userdata)

      // Log the user in by calling the update function from userContext
      updateUser(res.data.userdata);

      // Update the settings context with the stored settings
      initializeSettings(res.data.userdata.settings)

      // Store the message in state
      setMessage(res.data.message)

      // Trigger toaster and delay navigation
      setTimeout(() => {
        setIsLoading(false)
        // Navigate to login after toaster is shown
        navigate("/note")
      }, 2000);  // Delay for 2s to ensure toaster shows


    } catch (err) {
      console.log("ERROR:  ", err)
      // Handle error and set error state
      setError(err.response?.data?.message || "An error occurred");
      // Set Toaster
      toaster.create({
        description: err.response?.data?.message + ". Try again.",
        type: "error",
      })
      setIsLoading(false)
    }
  })

  // // Show the toaster after successful registration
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
  }, [message]);  // This will trigger when message is updated


  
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
          maxW="md"
          p={10}
          border={10}
          borderColor="black"
          borderRadius="md"
          boxShadow="lg"
        >
          <Stack>
            <Fieldset.Legend>Login</Fieldset.Legend>
            <Fieldset.HelperText>
              Please provide your login data
            </Fieldset.HelperText>
          </Stack>

          <Fieldset.Content>
            <form onSubmit={onSubmit}>
              <Stack
                gap="4"
                align="flex-start"
                maxW="md"
                size="lg"
                p={0}
              >
                <Field
                  label="Username"
                  invalid={!!errors.username}
                  errorText={errors.username?.message}
                >
                  <Input
                    {...register("username", { required: "Username is required" })}
                  />
                </Field>

                <Field
                  label="Password"
                  invalid={!!errors.password}
                  errorText={errors.password?.message}
                >
                  <PasswordInput
                    {...register("password", { required: "Password is required" })}
                  />
                </Field>

                <HStack spacing={4} align="flex-start" alignItems="center" w="100%">
                  <Button disabled={isLoading} type="submit" fontSize={"sm"}>
                    Login
                  </Button>

                  <VStack align="flex-start" gap={.5} fontSize={"sm"}>
                    <Link to={"/register"}>
                      No account yet?
                    </Link>
                    <Link to={"/forgetpassword"}>
                      Forgot password?
                    </Link>
                  </VStack>
                </HStack>

              </Stack>
            </form>
          </Fieldset.Content>

        </Fieldset.Root>

        <Toaster></Toaster>
      </Flex>
    </Container>
  )
}

export default LoginPage