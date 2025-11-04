import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
// import { persistor } from '../../store/store';

// export const fetchCurrentUser = createAsyncThunk(
//     "user/fetchCurrentUser",
//     async ({ name, pw }, thunkAPI) => {
//         console.log("FetchCurrentUser", name, pw)
//         try {
//             const res = await apiRequest.post("/auth/login", {
//                 name,
//                 pw
//             })
//             console.log("RES:  ", res.data.message, res.data.userdata)

//             return res.data;
//         } catch (err) {
//             return thunkAPI.rejectWithValue(err.response?.data || "Not authenticated");
//         }
//     }
// );


const initialState = {
    user: null,
    isLoggedIn: false,
}

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        // Set user on login or initial load
        setUser: (state, action) => {
            console.log("Set user: ", action.payload)
            state.user = action.payload
            state.isLoggedIn = true
        },

        // Merge updates to the user (used in userPage)
        updateUser: (state, action) => {
            const currentUser = state.user || {}
            const updatedUser = { ...currentUser, ...action.payload }
            state.user = updatedUser
        },

        // Clear user data (on logout)
        logout: (state) => {
            state.user = null
            state.isLoggedIn = false
        },
    },
})

export const { setUser, updateUser, logout } = userSlice.actions
export default userSlice.reducer