import React, { useEffect, useState } from "react";
import { Fieldset, Button, Box, Container, Stack, Input, Flex, Text, HStack, VStack } from '@chakra-ui/react'
import { Field } from "@/components/ui/field"
import { PasswordInput, PasswordStrengthMeter, } from "@/components/ui/password-input"
import { Toaster, toaster } from "@/components/ui/toaster"
import { Alert } from "@chakra-ui/react"
import axios from "axios";
import { useLocation, useNavigate, Link } from "react-router-dom"; // To access URL query parameters
import { useForm } from "react-hook-form"
import apiRequest from "../lib/apiRequest";


function ResetPasswordPage() {
  const [isTokenValid, setIsTokenValid] = useState(null); // to track token validity
  const [error, setError] = useState(""); // to display error message
  const [message, setMessage] = useState(""); // to display response message
  const [isLoading, setIsLoading] = useState(false);
  const location = useLocation(); // To get query parameters from the URL

  // Initialize useNavigate to navigate programmatically
  const navigate = useNavigate()

  // Extract the token from the URL query string
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get("token");

  // Check initially if link is still valid
  useEffect(() => {
    if (token) {
      // Send token to backend for validation
      const validateToken = async () => {
        try {
          // GET request to validatetoken API endpoint
          const res = await apiRequest.get(`/forgetpassword/validatetoken/${token}`);

          // Check if token contained in the link is still valid
          if (res.data.isValid) {
            setIsTokenValid(true); // Token is valid
          } else {
            setIsTokenValid(false); // Token is invalid or expired
            setError('Your password reset link has expired or is invalid.');
          }
        } catch (error) {
          setIsTokenValid(false);
          setError('There was an error verifying the token.');
          console.log(error)
        }
      };

      validateToken();
    } else {
      setIsTokenValid(false);
      setError('Invalid token.');
    }
  }, [token]); // Runs when the token changes


  // Initialize form with react-hook-form
  const { register, handleSubmit, formState: { errors }, } = useForm();

  // Handle password reset submit
  const onSubmit = handleSubmit(async (data) => {

    setIsLoading(true)
    setError("")

    const password = data.password

    try {
      // POST request to API resetpassword endpoint
      const res = await apiRequest.post(`/forgetpassword/resetpassword/${token}`, {
        password,
      })
      console.log("RES:  ", res.data.message)

      // Store the message in state
      setMessage(res.data.message)

      // Trigger toaster and delay navigation
      setTimeout(() => {
        setIsLoading(false)
        // Navigate to login after toaster is shown
        navigate("/login")
      }, 2000);  // Delay for 2s to ensure toaster shows

    } catch (err) {
      console.log("ERROR:  ", err.response?.data?.message || "An error occurred")

      // Handle error and set error state
      setError(err.response?.data?.message || "An error occurred");

      // Check if the error message contains "jwt expired"
      if (err.response?.data?.message && err.response?.data?.message.toLowerCase().includes("jwt expired")) {
        toaster.create({
          description: "Link expired. Request a new email to reset password.",
          type: "error",
        });
      } else {
        // Handle other errors (you can customize this message)
        toaster.create({
          description: err.response?.data?.message + " Request new Link.",
          type: "error",
        });
      }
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
            <Fieldset.Legend>Reset your Password</Fieldset.Legend>
            <Fieldset.HelperText>
              Please enter a new password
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
                  label="Password"
                  display={!isTokenValid ? "none" : "block"}
                  invalid={!!errors.password}
                  errorText={errors.password?.message}
                >
                  <PasswordInput
                    {...register("password", {
                      required: "Password is required", minLength: {
                        value: 6,
                        message: "Password must be at least 6 characters long"
                      }
                    })}
                  />
                </Field>

                {isTokenValid === false && (
                  <Alert.Root status="error">
                    <Alert.Indicator />
                    <Alert.Content>
                      <Alert.Title>Link expired</Alert.Title>
                      <Alert.Description>
                        Request new email to reset password.
                      </Alert.Description>
                    </Alert.Content>
                  </Alert.Root>
                )}

                <HStack spacing={4} align="flex-start" alignItems="center" justify={"center"} w="100%">
                  <Button disabled={isLoading} display={!isTokenValid ? "none" : "block"} type="submit" fontSize={"sm"}>
                    Reset Password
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

export default ResetPasswordPage;