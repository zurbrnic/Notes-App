import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import filterNotesByCurrentFilter from '../../lib/filterNotes'
import apiRequest from '../../lib/apiRequest'


// Async thunk to fetch notes
export const fetchNotes = createAsyncThunk(
    'filter/fetchNotes',
    async (_, { rejectWithValue }) => {
        try {
            console.log("FETCH NOTES")
            const res = await apiRequest.get('/note')
            console.log(res.data)
            return res.data.data
        } catch (err) {
            return rejectWithValue(err.response?.data?.message || 'Error fetching notes')
        }
    }
)


const initialState = {
    currentFilter: null,
    currentNotes: [],
    allNotes: [],
    allGroups: [],
    allUniqueGroups: [],
    isLoading: false,
    isNotesInitialized: false,
    editNote: null,
    error: null,
}

const filterSlice = createSlice({
    name: 'filter',
    initialState,
    reducers: {
        // Update current filter (e.g., group, tag)
        updateFilter: (state, action) => {

            console.log("UPdate Filter")
            const { filterName, updatedData, searchTerm = "" } = action.payload

            let newFilter = { ...state.currentFilter }

            if (Array.isArray(updatedData) && updatedData.length === 0) {
                delete newFilter[filterName]
            } else {
                newFilter[filterName] = updatedData
            }

            state.currentFilter = newFilter

            // Filter notes in state
            const filteredNotes = filterNotesByCurrentFilter(
                { notes: state.allNotes, currentfilter: newFilter },
                searchTerm
            )

            const filteredObj = Object.fromEntries(
                filteredNotes.map((note, idx) => [idx, note])
            )

            state.currentNotes = filteredObj
            state.isNotesInitialized = true
        },

        // Update notes manually (after create/edit/delete)
        updateNotes: (state, action) => {
            console.log("Update Notes reducers")
            const newData = action.payload
            const allNotesMap = Object.fromEntries(
                state.allNotes.map((n, i) => [n.id || i, n])
            )

            const mergedNotes = { ...allNotesMap, ...newData }
            state.allNotes = Object.values(mergedNotes)
            state.currentNotes = mergedNotes
        },

        updateUniqueGroupNames: (state, action) => {
            const newGroupName = action.payload
            if (!newGroupName?.trim()) return

            state.allUniqueGroups = [
                ...new Set([...state.allUniqueGroups, newGroupName.trim()])
            ]
        },

        refetchNotes: (state) => {
            state.currentNotes = {}
            state.allNotes = []
        },

        setEditNote: (state, action) => {
            state.editNote = action.payload
        },

        clearEditNote: (state) => {
            state.editNote = null
        },

        // Reset state (e.g., on logout)
        logoutFilter: (state) => {
            Object.assign(state, initialState)
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchNotes.pending, (state) => {
                state.isLoading = true
            })
            .addCase(fetchNotes.fulfilled, (state, action) => {
                state.allNotes = Object.values(action.payload)
                state.currentNotes = action.payload
                state.isLoading = false
                // Add an object with all unique group names to the user in local storage
                const previousGroups = state.allUniqueGroups ?? [];

                // // Extract group names from notes and filter out null/undefined values
                const noteGroups = Object.values(state.allNotes)
                    .map(note => note.group)
                    .filter(group => group != null); // removes both null and undefined

                state.allUniqueGroups = [...new Set([
                    ...previousGroups,  // Include the existing groups from user.allUniqueGroups
                    ...noteGroups       // Add the new groups from allNotes
                ])];

                // state.allUniqueGroups
                console.log("Fetched New Notes  ",state.allUniqueGroups)
            })
            .addCase(fetchNotes.rejected, (state, action) => {
                state.error = action.payload
                state.isLoading = false
            })
    }
})

export const {
    updateFilter,
    updateNotes,
    updateUniqueGroupNames,
    refetchNotes,
    setEditNote,
    clearEditNote,
    logoutFilter,
} = filterSlice.actions

export default filterSlice.reducer