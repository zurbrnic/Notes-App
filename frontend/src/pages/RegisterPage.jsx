import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { Fieldset, Button, Container, Stack, Flex, Input, Text, HStack } from '@chakra-ui/react'
import { Toaster, toaster } from "@/components/ui/toaster"
import { Field } from "@/components/ui/field"
import { PasswordInput, PasswordStrengthMeter, } from "@/components/ui/password-input"
import { useForm } from "react-hook-form"

import apiRequest from '../lib/apiRequest';

const RegisterPage = () => {
    // States
    const [error, setError] = useState("")
    const [message, setMessage] = useState(''); // Store the success message here
    const [isLoading, setIsLoading] = useState(false)

    // Initialize useNavigate to navigate programmatically
    const navigate = useNavigate();

    // Initialize form with react-hook-form
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    // Handle Register 
    const onSubmit = handleSubmit(async (data) => {
        setIsLoading(true)
        setError("")
        console.log(data)
        const username = data.username
        const email = data.email
        const password = data.password

        try {
            // POST request to API register endpoint
            const res = await apiRequest.post("/auth/register", {
                username,
                email,
                password
            })
            // Store the message in state
            setMessage(res.data.message);

            // Trigger toaster and delay navigation
            setTimeout(() => {
                setIsLoading(false)
                // Navigate to login after toaster is shown
                navigate("/login")
            }, 2000);  // Delay for 2s to ensure toaster shows


            console.log(res.data.message)
        } catch (err) {
            // Handle error and set error state
            setError(err.response?.data?.message || "An error occurred");
            // Set Toaster
            toaster.create({
                description: err.response?.data?.message + ". Provide other login data.",
                type: "error",
            })
            setIsLoading(false)
        }
    })

    // Show the toaster after successful registration
    useEffect(() => {
        if (message) {
            toaster.create({
                description: message,
                type: "success",
            });
        }
    }, [message]); // This will trigger when message is updated


    return (

        <Container>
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
                        <Fieldset.Legend>Register</Fieldset.Legend>
                        <Fieldset.HelperText>
                            Please provide your data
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
                                        name='username'
                                        {...register("username", {
                                            required: "Username is required",
                                            minLength: {
                                                value: 4,
                                                message: "Username must be at least 4 characters long"
                                            }
                                        })}
                                    />
                                </Field>

                                <Field
                                    label="Email address"
                                >
                                    <Input
                                        name="email"
                                        type="email"
                                        {...register("email", { required: "Email is required" })}
                                    />
                                </Field>

                                <Field
                                    label="Password"
                                    invalid={!!errors.password}
                                    errorText={errors.password?.message}
                                >
                                    <PasswordInput
                                        {...register("password", {
                                            required: "Password is required",
                                            minLength: {
                                                value: 6,
                                                message: "Password must be at least 6 characters long"
                                            }
                                        })}
                                    />
                                </Field>

                                <HStack fontSize={"sm"}>
                                    <Button disabled={isLoading} type="submit" alignSelf="flex-start" >
                                        Register
                                    </Button>

                                    <Link to={"/login"}>
                                        Already have an account?
                                    </Link>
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

export default RegisterPage