// API function to fetch quotes
export async function getQuotes() {
    const response = await fetch("https://api.quotable.io/quotes?limit=50&maxLength=200");
    var data = await response.json();
    return data.results; // Only return the results array
}
