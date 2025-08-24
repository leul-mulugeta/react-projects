import { useEffect, useState } from "react";
import "./App.css";
import { getQuotes } from "./services/api";

function App() {
    // State for all quotes
    const [quotes, setQuotes] = useState([]);
    // State for the currently displayed quote
    const [quote, setQuote] = useState(null);
    // States for loading and error feedback
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // Function to pick a random quote from the list
    const getNewQuote = () => {
        if (quotes.length === 0) return; // Prevent errors if quotes haven't loaded yet
        let randomIndex = Math.floor(Math.random() * quotes.length);
        setQuote(quotes[randomIndex]);
    };

    // Effect for fetching and processing quotes on mount
    useEffect(() => {
        const loadQuotes = async () => {
            try {
                setIsLoading(true); // Show loading message
                const quotes = await getQuotes();
                setQuotes(quotes);
                setError(null); // Clear previous errors
            } catch (err) {
                console.error(err); // Log for developers
                setError("Failed to load quotes. Please try again later."); // Message for users
            } finally {
                setIsLoading(false); // Hide loading message
            }
        };

        loadQuotes();
    }, []); // Empty dependency array, runs only once on mount

    // Effect for setting the initial quote once quotes are loaded
    useEffect(() => {
        if (quotes.length > 0) {
            getNewQuote();
        }
    }, [quotes]);

    // Function to render content depending on loading/error state
    const renderContent = () => {
        if (isLoading) {
            return <p>Loading quotes...</p>;
        }

        if (error) {
            return <p className="text-danger">{error}</p>;
        }

        return (
            <>
                <p id="text" className="fs-4 fst-italic" aria-live="polite">
                    "{quote?.content}" {/* Safe optional chaining in case quote is undefined */}
                </p>
                <p id="author" className="text-end fw-bold">
                    - {quote?.author}
                </p>
                <div className="d-flex justify-content-between mt-4">
                    <a
                        id="tweet-quote"
                        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                            `"${quote?.content}" - ${quote?.author}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary"
                        aria-label="Tweet this quote"
                    >
                        Tweet
                    </a>
                    <button id="new-quote" onClick={getNewQuote} className="btn btn-primary" aria-label="Generate a new quote">
                        New quote
                    </button>
                </div>
            </>
        );
    };

    return (
        <div className="d-flex justify-content-center align-items-center" style={{ height: "90vh" }}>
            <div id="quote-box" className="border rounded p-4 bg-white shadow-sm text-center w-50">
                {renderContent()}
            </div>
        </div>
    );
}

export default App;
