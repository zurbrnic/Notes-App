import { createContext, useState, useEffect, useContext, useCallback } from "react"
import { useUser } from "./userContext"
import filterNotesByCurrentFilter from "../lib/filterNotes"
import { getUser, saveUser } from "../lib/localStorageHandler"

export const FilterContext = createContext()


export const FilterContextProvider = ({ children }) => {
    // Load dependencies
    const { logout } = useUser();

    // Define States
    // Selected Filter settings 
    const [currentFilter, setCurrentFilter] = useState(null)    // Track filter settings

    // Selected Notes (stored in local storage user)
    const [currentNotes, setCurrentNotes] = useState(() => {
        // Try to get the user from localStorage
        const user = getUser();

        // Check if user exists in localStorage 
        if (!user) return {};

        // If currentnotes doesn't exist, set it to user.notes and save back to localStorage
        if (!user.currentnotes) {
            user.currentnotes = user.notes || {};
            saveUser(user);
        }

        // If currentnotes exists, return it;
        return user.currentnotes;
    });

    // All Notes (stored in local storage)
    const [allNotes, setAllNotes] = useState(() => {
        // Try to get the user from localStorage

        const user = getUser();

        // Check if user exists in localStorage 
        if (!user) return {};

        // If user.notes doesn't exist, set it to empty object and save back to localStorage
        if (!user.notes) {
            user.notes = {};
            saveUser(user);
        }

        // If user.notes exists, return it;
        return Object.values(user.notes || {});
    });


    const [allUniqueGroups, setAllUniqueGroups] = useState([]);             // Track all unique note group names
    const [isNotesInitialized, setIsNotesInitialized] = useState(false);    // Track if notes have been initialized
    const [selectedEditNote, setSelectedEditNote] = useState(null)          // Track note to be updated/edited  


    // Once currentNotes is initialized or changed (i.e., state is set for the first time), update the isNotesInitialized flag
    useEffect(() => {
        // console.log("FilterContext useEffect currentNotes initialisation", allNotes, currentNotes)
        // Load user from local storage
        const user = getUser();
        if (!user) {
            console.log("No user found in localStorage");
            return;
        }

        // Current time
        let currentTime = Date.now();

        // Check last reload timestamp (if > as threshold -> logout)
        if (user.lastReloadTimestamp < currentTime - 1000 * 60 * 60) {
            console.log("FilterContext stored user expired")
            logout()
            return
        }

        // Add/update the timestamp
        user.lastReloadTimestamp = currentTime;

        // Add an object with all unique group names to the user in local storage
        const previousGroups = user.allGroups ?? [];

        // Extract group names from notes and filter out null/undefined values
        const noteGroups = Object.values(allNotes)
            .map(note => note.group)
            .filter(group => group != null); // removes both null and undefined

        user.allGroups = [...new Set([
            ...previousGroups,  // Include the existing groups from user.allGroups
            ...noteGroups       // Add the new groups from allNotes
        ])];

        // Save "user" back to localStorage
        saveUser(user);

        // Update State
        setAllUniqueGroups(user.allGroups);

        // FilterContext is initialized
        setIsNotesInitialized(true);

    }, [currentNotes, allNotes]);



    const updateFilter = useCallback(async ({ filterName, updatedData, searchTerm = "" }) => {
        // console.log("FilterContext: updateFilter", filterName, updatedData);

        // Retrieve the current user data from localStorage
        const user = getUser();
        if (!user) return;

        if (filterName && updatedData !== undefined) {
            // Update currentFilter
            let newFilter = { ...user.currentfilter };

            if (Array.isArray(updatedData) && updatedData.length === 0) {
                delete newFilter[filterName]; // Remove empty filters
            } else {
                newFilter[filterName] = updatedData;
            }
            user.currentfilter = newFilter;
            setCurrentFilter(newFilter);
        }

        // Filter Notes
        const filteredNotes = filterNotesByCurrentFilter(user, searchTerm);
        // console.log("FilteredNotes: ", filteredNotes)
        const filteredObj = Object.fromEntries(
            filteredNotes.map((note, idx) => [idx, note])
        );

        // Update currentNotes and local storage
        user.currentnotes = filteredObj;
        setCurrentNotes(filteredObj);
        saveUser(user);
    }, []);


    const updateNotes = useCallback(async (newData) => {
        // Retrieve the current user data from localStorage
        const user = getUser();
        if (!user) return;

        // Merge the updated properties with the existing data
        user.currentnotes = { ...user.currentnotes, ...newData }
        user.notes = { ...user.notes, ...newData }

        console.log("FilterContext updateNotes: Update currentNotes in local store 'user'", user)
        // Update "curretsettings" state and "user.settings" in the localStorage
        setCurrentNotes(user.currentnotes);
        setAllNotes(Object.values(user.notes));
        saveUser(user);
    }, []);


    const updateUniqueGroupNames = useCallback(async (newGroupName) => {
        // Retrieve the current user data from localStorage
        const user = getUser();
        if (!user || !newGroupName?.trim()) return;

        // Update the allGroups array by adding the new group title if it doesn't already exist
        user.allGroups = [
            ...new Set(
                [...(user.allGroups ?? []), newGroupName]
                    .filter(group => typeof group === 'string' && group.trim() !== '')
            )
        ];
        console.log("FilterContext updateUniqueGroups: Update allGroups in local store user", user)
        // Update "allUniqueGroups" state and "user" in the localStorage
        setAllUniqueGroups(user.allGroups);
        saveUser(user);
    }, []);


    const refetchNotes = useCallback(async () => {
        // Get the current user from localStorage
        const user = getUser();
        if (!user) return;

        console.log("FilterContext refetchNotes to empty currentnotes in stored user ")

        // Reset currentnotes to an empty object
        user.currentnotes = {};
        user.notes = {};

        // Save the updated user object back to localStorage
        saveUser(user);

        // Update "currentNotes" and "allNotes" state 
        setCurrentNotes({});
        setAllNotes({});

        // console.log("FilterContext refetchNotes: currentnotes has been reset", user.currentnotes);
    }, []);


    // Logout function to reset all states
    const logoutFilterContext = useCallback(async () => {
        setCurrentFilter(null);
        setCurrentNotes({});
        setAllUniqueGroups([]);
        setIsNotesInitialized(false);
        setAllNotes({});
    }, []);


    const updateEditNote = useCallback(async (noteData) => {
        setSelectedEditNote(noteData)
    }, []);


    return (
        <FilterContext.Provider value={{
            currentFilter,
            currentNotes,
            allNotes,
            selectedEditNote,
            isNotesInitialized,
            allUniqueGroups,
            updateFilter,
            updateNotes,
            updateEditNote,
            refetchNotes,
            logoutFilterContext,
            updateUniqueGroupNames,
        }} >
            {children}
        </FilterContext.Provider>
    )
}


// Workflow:    User logs in --> /Dashboard --> Click on Notes Group --> Set filter to curent Notes Group --> /notegroup endpoint (former /note)
//              --> Shows all the notes which have the selected notegroup property

// -
// -    When /note endpoint is loaded, the data is fetched from the api the first time and in the local storage, a property "notes" and "currentNotes"
//      and the "allNotes" and "currentNotes" states are updated
// -    Everytime the /note endpoint is accessed, it is checked if the allNotes context exists and if thats the case, the api
//      endpoint is not called again
// -    Everytime a note is updated or a new note is added, when the changes are posted to the database, the context and thus the
//      Local storage is updated with the new/amended note
// -    When a filter is selected/updated, the "currentFilter" and "currentNotes" states the context are updated using updatefilter() and a property
//      "currentFilter" and "currentNotes" are updated in the localStorage
//
// 
