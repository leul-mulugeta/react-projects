import { useEffect, useState, useRef } from "react";
import "./App.css";

function App() {
    // State variables
    const [mode, setMode] = useState("session"); // either "session" or "break"
    const [breakLength, setBreakLength] = useState(5); // in minutes
    const [sessionLength, setSessionLength] = useState(25); // in minutes
    const [currentTime, setCurrentTime] = useState(sessionLength * 60); // in seconds
    const [isRunning, setIsRunning] = useState(false); // Timer running state

    // Refs (persist values across renders without causing re-renders)
    const intervalRef = useRef(null); // stores setInterval ID
    const audioRef = useRef(null); // reference to the beep audio element

    // Format time as mm:ss
    const formatTime = (timeInSeconds) => {
        const minutes = Math.floor(timeInSeconds / 60)
            .toString()
            .padStart(2, "0");
        const seconds = (timeInSeconds % 60).toString().padStart(2, "0");
        return `${minutes}:${seconds}`;
    };

    // Handle increment/decrement of break/session lengths
    const handleLengthChange = (type, action) => {
        if (type === "break") {
            setBreakLength((prev) => {
                const newValue = action === "increment" ? prev + 1 : prev - 1;
                if (newValue < 1 || newValue > 60) return prev; // clamp to [1, 60]
                return newValue;
            });
        } else if (type === "session") {
            setSessionLength((prev) => {
                const newValue = action === "increment" ? prev + 1 : prev - 1;
                if (newValue < 1 || newValue > 60) return prev; // clamp to [1, 60]
                return newValue;
            });
        }
    };

    // Toggle start/stop
    const startStop = () => {
        setIsRunning(!isRunning);
    };

    // Reset to initial state
    const reset = () => {
        clearInterval(intervalRef.current); // stop timer if running
        intervalRef.current = null;

        // Stop and rewind audio
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }

        // Reset states
        setIsRunning(false);
        setMode("session");
        setBreakLength(5);
        setSessionLength(25);
        setCurrentTime(25 * 60);
    };

    // Sync currentTime with updated session/break lengths when user adjusts them
    useEffect(() => {
        if (mode === "session") {
            setCurrentTime(sessionLength * 60);
        } else {
            setCurrentTime(breakLength * 60);
        }
    }, [breakLength, sessionLength]); // runs when lengths change

    // Timer logic
    useEffect(() => {
        if (isRunning) {
            // Start interval when running
            intervalRef.current = setInterval(() => {
                setCurrentTime((prevTime) => {
                    if (prevTime > 0) {
                        return prevTime - 1;
                    }

                    // When timer hits 0 -> play sound
                    if (audioRef.current) {
                        audioRef.current.pause();
                        audioRef.current.currentTime = 0;
                        audioRef.current.play();
                    }

                    // Switch between session and break
                    if (mode === "session") {
                        setMode("break");
                        return breakLength * 60;
                    } else {
                        setMode("session");
                        return sessionLength * 60;
                    }
                });
            }, 1000);
        } else {
            // Pause timer
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

        // Cleanup on unmount or when dependencies change
        return () => clearInterval(intervalRef.current);
    }, [isRunning, mode, breakLength, sessionLength]);

    return (
        <div id="container">
            <audio ref={audioRef} id="beep" src="https://cdn.freecodecamp.org/testable-projects-fcc/audio/BeepSound.wav"></audio>
            <div id="clock">
                <h1>25 + 5 Clock</h1>
                <div id="length-controls">
                    <div className="length-control">
                        <label id="break-label">Break Length</label>
                        <div className="length-buttons">
                            <button
                                id="break-decrement"
                                onClick={() => handleLengthChange("break", "decrement")}
                                disabled={isRunning}
                                aria-label="Decrease break length by 1 minute"
                            >
                                -
                            </button>
                            <span id="break-length">{breakLength}</span>
                            <button
                                id="break-increment"
                                onClick={() => handleLengthChange("break", "increment")}
                                disabled={isRunning}
                                aria-label="Increase break length by 1 minute"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <div className="length-control">
                        <label id="session-label">Session Length</label>
                        <div className="length-buttons">
                            <button
                                id="session-decrement"
                                onClick={() => handleLengthChange("session", "decrement")}
                                disabled={isRunning}
                                aria-label="Decrease session length by 1 minute"
                            >
                                -
                            </button>
                            <span id="session-length">{sessionLength}</span>
                            <button
                                id="session-increment"
                                onClick={() => handleLengthChange("session", "increment")}
                                disabled={isRunning}
                                aria-label="Increase session length by 1 minute"
                            >
                                +
                            </button>
                        </div>
                    </div>
                </div>

                <div id="timer" className={mode}>
                    <div id="timer-label">{mode.toUpperCase()}</div>
                    <div id="time-left">{formatTime(currentTime)}</div>
                </div>

                <button id="start_stop" onClick={startStop} aria-label="Start or pause the timer">
                    {isRunning ? "Pause" : "Start"}
                </button>
                <button id="reset" onClick={reset} aria-label="Reset timer and settings to default values">
                    Reset
                </button>
            </div>
        </div>
    );
}

export default App;
