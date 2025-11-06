import { HStack, Box, Button } from "@chakra-ui/react";
import { memo } from "react";
import { FaRegPlusSquare } from "react-icons/fa";
import { MdLogout, MdLogin } from "react-icons/md";
import { Link } from "react-router-dom";

const AuthButtonsNavbar = memo(({ user, onLogout }) => {
  return (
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
            <Button variant={"ghost"} size={{ base: "md", sm: "md" }} px={0} onClick={onLogout}>
              <MdLogout />
            </Button>
          </Box>

          {/* Logout for sm and above */}
          <Box display={{ base: "none", sm: "inline" }}>
            <Button variant={"ghost"} size={{ base: "sm", sm: "md" }} onClick={onLogout}>
              <MdLogout />
              Logout
            </Button>
          </Box>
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
  );
});

export default AuthButtonsNavbar
