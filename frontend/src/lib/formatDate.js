// Change date format to dd.MMM YYYY, HH:MM
const formatCreatedAt = (timestamp) => {
    const createdAtTime = new Date(timestamp).toLocaleString('de-DE', {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,  // Set to false for 24-hour time format
        second: undefined,
    });
    return createdAtTime
}

export default formatCreatedAt;