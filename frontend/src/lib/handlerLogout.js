import { logoutFilter } from "../features/filter/filterSlice"
import { logout } from "../features/user/userSlice"
import apiRequest from "./apiRequest"
import { toaster } from "@/components/ui/toaster"

export const handlerLogoutHelper = async (dispatch, logoutFilter, setMessage, setError) => {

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

