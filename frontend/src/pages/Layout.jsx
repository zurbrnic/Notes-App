import { Navigate, Outlet } from "react-router-dom"
import { useSelector } from "react-redux"
import { Box, Flex, Container } from "@chakra-ui/react"

import Navbar from "../components/Navbar"

function Layout() {
    // Layout for pages without authentification
    return (
        <Box className="layout">
            <Box className="navbar" position="sticky" top="0" zIndex="999">
                <Navbar />
            </Box>
            <Container maxW="1140px" p={0} pt={2} className="content">
                <Outlet />
            </Container>
        </Box>
    );
}

function RequireAuth() {
    // Layout for pages with authentification

    const { user } = useSelector((state) => state.user);

    if (!user) return <Navigate to="/login" />
    else {
        return (
            <Container className="layout" maxW="100%" p={0}>
                <Box className="navbar" position="sticky" top="0" zIndex="999" >
                    <Navbar />
                </Box>
                <Container className="content" maxW="1140px" p={0} pt={2}>
                    <Outlet />
                </Container>
            </Container>
        )
    }
}

export { Layout, RequireAuth };