import { updateUser, logout } from "../features/user/userSlice";
import { logoutFilter } from "../features/filter/filterSlice";
import apiRequest from "../lib/apiRequest";



export const handleSaveSettingsHelper = async ({user, dispatch, navigate, setMessage, updateError, errorToaster}) => {

    const updatedDatas = {
      settings: user.settings,
    };

    try {
      // PUT request to API user endpoint
      const res = await apiRequest.put(`user/${user.id}`, {
        settings: user.settings,
      })
      console.log("RES:  ", res.data.message)

      // Call the updateUser function to update state and localStorage
      dispatch(updateUser(updatedDatas));

      // Store the message in state
      setMessage("Update Settings successful")

      // Redirect to note page
      setTimeout(() => {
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
          // Navigate to login page if cookie expired
          navigate("/login")
        }, 2000)
      }
      else {
        // Delay navigation to show toast
        setTimeout(() => {
          // Set loading state to false
          // Navigate to login page if cookie expired
          navigate("/")
        }, 2000)
      }
    }
  }



// Normalize spotlight to always be an array of strings
const normalizeSpotlight = (spot) => {
    if (Array.isArray(spot)) return spot.map(String);

    if (spot == null) return [];

    if (typeof spot === "string")
        return spot.split(",").map(s => s.trim()).filter(Boolean);

    if (typeof spot === "number")
        return [String(spot)];

    if (typeof spot === "object")
        return Object.values(spot).map(String);

    return [];
};

// Spotlight Handler
export const handleSpotlightChangeHelper = ({ user, key, value, dispatch }) => {
    event.preventDefault();   // Prevent default behavior
    event.stopPropagation();  // Stop event from bubbling

    // Modify the value based on the key
    let oldValue = normalizeSpotlight(user.settings.spotlight);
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


