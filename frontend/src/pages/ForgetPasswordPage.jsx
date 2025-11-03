import React, { useEffect, useState } from "react";
import { Fieldset, Button, Box, Container, Stack, Input, Flex, Text, HStack, VStack } from '@chakra-ui/react'
import { Field } from "@/components/ui/field"
import { Toaster, toaster } from "@/components/ui/toaster"
import { Alert } from "@chakra-ui/react"
import axios from "axios";
import { useLocation } from "react-router-dom"; // To access URL query parameters
import { useForm } from "react-hook-form"
import apiRequest from "../lib/apiRequest";


function ForgetPasswordPage() {
  const [isTokenValid, setIsTokenValid] = useState(null);   // to track token validity
  const [message, setMessage] = useState("");               // to display response message
  const [error, setError] = useState("");                   // to display response message
  const [isEmailValid, setIsEmailValid] = useState(null);   // to track token validity
  const [isLoading, setIsLoading] = useState(false);

  // Initialize form with react-hook-form
  const { register, handleSubmit, formState: { errors }, } = useForm();

  // Handle submit
  const onSubmit = handleSubmit(async (data) => {
    setIsLoading(true)
    setError("")

    const email = data.email

    try {
      // POST request to API login endpoint
      const res = await apiRequest.post("/forgetpassword/forgetpassword", {
        email,
      })
      console.log("RES:  ", res.data.message)

      // Store the message in state and change email valid state
      setMessage(res.data.message)
      setIsEmailValid(true);


    } catch (err) {
      console.log("ERROR:  ", err.response?.data?.message || "An error occurred")
      setIsEmailValid(false);
      // Handle error and set error state
      setError(err.response?.data?.message || "An error occurred");
      // Set Toaster
      toaster.create({
        description: err.response?.data?.message + " Try again.",
        type: "error",
      })
      setIsLoading(false)
    }
  });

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
  }, [message]) // This will trigger when message is updated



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
            <Fieldset.Legend>Forgot your Password?</Fieldset.Legend>
            <Fieldset.HelperText>
              Please provide your email and you will receive a password reset link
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
                  label="Email"
                  display={isEmailValid ? "none" : "block"}
                  invalid={!!errors.email}
                  errorText={errors.email?.message}
                >
                  <Input
                    {...register("email", { required: "Email is required" })}
                  />
                </Field>

                {isEmailValid === false && (
                  <Alert.Root status="error">
                    <Alert.Indicator />
                    <Alert.Content>
                      <Alert.Title>User Email not found</Alert.Title>
                      <Alert.Description>
                        Check your email for any typo or provide a new email.
                      </Alert.Description>
                    </Alert.Content>
                  </Alert.Root>
                )}

                {isEmailValid && (
                  <Alert.Root status="success">
                    <Alert.Indicator />
                    <Alert.Content>
                      <Alert.Title>Email sent successfully</Alert.Title>
                      <Alert.Description>
                        Please check your Inbox and reset the password with the provided link.
                      </Alert.Description>
                    </Alert.Content>
                  </Alert.Root>
                )}

                <HStack spacing={4} align="flex-start" alignItems="center" justify={"center"} w="100%">
                  <Button display={isEmailValid ? "none" : "block"} disabled={isLoading} type="submit" fontSize={"sm"}>
                    Request password reset link
                  </Button>
                </HStack>

              </Stack>
            </form>
          </Fieldset.Content>

        </Fieldset.Root>
      </Flex>
    </Container>
  );
}

export default ForgetPasswordPage;