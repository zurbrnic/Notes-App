const filterNotesByCurrentFilter = (user, searchTerm = "") => {
    const filter = user.currentfilter || {};
    const notes = Object.values(user.notes || {});
    const lowerSearchTerm = searchTerm.toLowerCase().trim();

    // No filters and no search? Return all notes
    if (Object.keys(filter).length === 0 && !lowerSearchTerm) return notes;

    // Filtering the notes array. Includes all notes which meets the filter requirements
    return notes.filter(note => {
        // First: filter notes according filter object
        // Object.entries(filter) converts the filter object into an array of [key, values] pairs.
        // .every() means all filter conditions must be true for this note to be included. E.g. for { class: ['math', 'science'], tags: ['urgent'] }, the note must pass both filters.
        const matchesFilters = Object.entries(filter).every(([key, values]) => {

            // Skip non-array filters
            if (!Array.isArray(values)) return true;

            // Retrieves the value from the current note for the property it is filtering by.
            const noteValue = note[key];

            // If noteValue is an array (like tags with multiple entries), check intersection
            if (Array.isArray(noteValue)) {
                // Loops over each item v in the note’s array value and checks if that item is included in the filter’s values.
                // Returns true if at least one of the note’s tags (or array items) is in the filter list — meaning this note matches this filter condition.
                return noteValue.some(v => values.includes(v));
            }
            // If the note’s property is a simple value (like a string or number, not an array), this line checks if that value is included in the filter array.

            return values.includes(noteValue);
        });

        // If no filters match early return with no notes
        if (!matchesFilters) return false;

        // Second: if there's a search term, check if it matches any property
        if (lowerSearchTerm) {
            // List of properties to search in
            const searchableProps = ['title', 'text', 'abstract', 'class', 'group', 'createdAt'];

            // Check tags separately (array)
            const tagMatch = (note.tags || []).some(tag =>
                tag.toLowerCase().includes(lowerSearchTerm)
            );

            // Check other string properties
            const otherPropsMatch = searchableProps.some(prop => {
                const val = note[prop];
                if (typeof val === 'string') {
                    return val.toLowerCase().includes(lowerSearchTerm);
                }
                return false;
            });

            return tagMatch || otherPropsMatch;
        }

        // No search term, and filters matched
        return true;
    });
};

export default filterNotesByCurrentFilter;