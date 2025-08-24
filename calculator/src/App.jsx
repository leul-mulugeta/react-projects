import { useState, useEffect, useCallback } from "react";
import { evaluate } from "mathjs"; // Using mathjs to safely evaluate expressions
import "./App.css";

const MAX_DIGITS = 20; // Maximum number of digits allowed
const ERROR_TIMEOUT = 1000; // Duration to show error messages in milliseconds

function App() {
    // State variables
    const [display, setDisplay] = useState("0"); // Current value on screen
    const [expression, setExpression] = useState(""); // Full calculation expression
    const [disabled, setDisabled] = useState(false); // Disable buttons on error

    // Reset calculator to initial state
    const handleClear = useCallback(() => {
        setDisplay("0");
        setExpression("");
    }, []);

    // Handles number or decimal input
    const handleNumber = useCallback(
        (number) => {
            // Max digits reached
            if (display.length === MAX_DIGITS) {
                const temp = display;
                setDisabled(true);
                setDisplay("MAX 20 DIGITS");
                setTimeout(() => {
                    setDisplay(temp);
                    setDisabled(false);
                }, ERROR_TIMEOUT);
                return;
            }
            // Prevent multiple leading zeros
            else if (display === "0" && number === "0") return;
            // Prevent multiple evaluations
            else if (expression.includes("=")) {
                handleClear();
                number === "." ? setDisplay("0" + number) : setDisplay(number);
            }
            // Prevent multiple decimals
            else if (number === "." && display.includes(".")) return;
            // Replace initial zero
            else if (display === "0") {
                setDisplay(number);
            }
            // Append number
            else {
                setDisplay((prev) => prev + number);
            }
        },
        [display, expression, handleClear]
    );

    // Handles operator input
    const handleOperator = useCallback(
        (operator) => {
            // Prevent double operators (e.g., "5 + +")
            if (["+", "-", "x", "/"].some((op) => op === expression[expression.length - 1]) && display.length === 0) {
                return;
            }
            // Prevent multiple evaluations
            if (expression.includes("=")) {
                handleClear();
            }

            // Append display + operator to expression and clear current display
            setExpression((prev) => prev + " " + display + " " + operator);
            setDisplay("");
        },
        [expression, display, handleClear]
    );

    // Evaluates the current expression safely
    const handleEquals = useCallback(() => {
        // Prevent multiple evaluations
        if (expression.includes("=")) return;

        try {
            // Replace calculator operators with mathjs-compatible ones
            const safeExpr = (expression + " " + display).replace(/x/g, "*").replace(/÷/g, "/");
            const result = evaluate(safeExpr);

            setExpression(safeExpr + " = " + result);
            setDisplay(String(result));
        } catch (error) {
            // Handle evaluation errors
            setDisabled(true);
            setDisplay("ERR");
            setTimeout(() => {
                setDisabled(false);
                handleClear();
            }, ERROR_TIMEOUT);
        }
    }, [expression, display]);

    // Keyboard input support
    useEffect(() => {
        const handleKeyDown = (event) => {
            const numberKeys = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

            if (numberKeys.includes(event.key) || event.key === ".") {
                handleNumber(event.key);
            } else if (["+", "-", "/", "*", "x"].includes(event.key)) {
                handleOperator(event.key === "*" ? "x" : event.key === "/" ? "÷" : event.key);
            } else if (event.key === "Enter" || event.key === "=") {
                handleEquals();
                event.preventDefault();
            } else if (event.key === "Escape" || event.key.toLowerCase() === "c") {
                handleClear();
                event.preventDefault();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [handleNumber, handleOperator, handleEquals, handleClear]);

    // Define all buttons in order, with labels, aria-labels, and onClick handlers
    const buttons = [
        // Top row
        { id: "clear", label: "AC", aria: "all clear", onClick: handleClear },
        { id: "divide", label: "÷", aria: "divide", onClick: () => handleOperator("÷") },
        { id: "multiply", label: "x", aria: "multiply", onClick: () => handleOperator("x") },

        // Second row
        { id: "seven", label: "7", aria: "seven", onClick: () => handleNumber("7") },
        { id: "eight", label: "8", aria: "eight", onClick: () => handleNumber("8") },
        { id: "nine", label: "9", aria: "nine", onClick: () => handleNumber("9") },
        { id: "subtract", label: "-", aria: "subtract", onClick: () => handleOperator("-") },

        // Third row
        { id: "four", label: "4", aria: "four", onClick: () => handleNumber("4") },
        { id: "five", label: "5", aria: "five", onClick: () => handleNumber("5") },
        { id: "six", label: "6", aria: "six", onClick: () => handleNumber("6") },
        { id: "add", label: "+", aria: "add", onClick: () => handleOperator("+") },

        // Fourth row
        { id: "one", label: "1", aria: "one", onClick: () => handleNumber("1") },
        { id: "two", label: "2", aria: "two", onClick: () => handleNumber("2") },
        { id: "three", label: "3", aria: "three", onClick: () => handleNumber("3") },
        { id: "equals", label: "=", aria: "equals", onClick: handleEquals },

        // Bottom row
        { id: "zero", label: "0", aria: "zero", onClick: () => handleNumber("0") },
        { id: "decimal", label: ".", aria: "decimal point", onClick: () => handleNumber(".") },
    ];

    return (
        <div id="outer-container">
            <div id="container">
                {/* Show the full expression */}
                <div id="formula">{expression}</div>

                {/* Show display; add red text if in error */}
                <div id="display" className={disabled === true ? "error" : ""}>
                    {display}
                </div>

                {/* Buttons grid */}
                <div id="buttons-wrapper">
                    {buttons.map(({ id, label, aria, onClick }) => (
                        <button
                            key={id}
                            id={id}
                            aria-label={aria}
                            onClick={onClick}
                            disabled={disabled} // Disable during errors
                            tabIndex={-1} // Prevents tab focus
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default App;
