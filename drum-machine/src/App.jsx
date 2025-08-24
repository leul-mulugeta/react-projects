import { useState, useEffect } from "react";
import "./App.css";

function App() {
    // State to store the currently displayed drum sound
    const [audio, setAudio] = useState("");

    // Array of drum pads with their ID, key, and audio URL
    const drums = [
        { id: "Heater-1", key: "Q", audio: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-1.mp3" },
        { id: "Heater-2", key: "W", audio: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-2.mp3" },
        { id: "Heater-3", key: "E", audio: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-3.mp3" },
        { id: "Heater-4", key: "A", audio: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-4_1.mp3" },
        { id: "Clap", key: "S", audio: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-6.mp3" },
        { id: "Open-HH", key: "D", audio: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Dsc_Oh.mp3" },
        { id: "Kick-n-Hat", key: "Z", audio: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Kick_n_Hat.mp3" },
        { id: "Kick", key: "X", audio: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/RP4_KICK_1.mp3" },
        { id: "Closed-HH", key: "C", audio: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Cev_H2.mp3" },
    ];

    // Helper function to play the audio and show visual feedback
    const playSound = (drum) => {
        setAudio(drum.id); // Update display with the current drum sound

        // Play the corresponding audio element
        const audioEl = document.getElementById(drum.key);
        if (audioEl) {
            audioEl.currentTime = 0; // Restart sound if it's already playing
            audioEl.play(); // Play the sound
        }

        // Add a temporary "active" class for visual feedback
        const padEl = document.getElementById(drum.id);
        if (padEl) {
            padEl.classList.add("active");
            setTimeout(() => padEl.classList.remove("active"), 150);
        }
    };

    // Click handler for mouse interaction on drum pads
    const handleAudio = (event) => {
        const key = event.target.querySelector("audio")?.id; // Get the key associated with this pad
        const drum = drums.find((d) => d.key === key); // Find the drum object
        if (drum) playSound(drum); // Play the sound
    };

    // Handle keyboard events for drum pads
    useEffect(() => {
        const handleKeyDown = (event) => {
            const pressedKey = event.key.toUpperCase(); // Convert key to uppercase
            const drum = drums.find((d) => d.key === pressedKey); // Find the corresponding drum
            if (drum) playSound(drum); // Play the sound
        };

        // Add event listener for key presses
        window.addEventListener("keydown", handleKeyDown);
        // Cleanup listener when component unmounts
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [drums]);

    return (
        <div id="container">
            <div id="drum-machine">
                {/* Display the current drum sound */}
                <div id="display">{audio}</div>

                {/* Wrapper for drum pads */}
                <div id="wrapper">
                    {drums.map((drum) => (
                        <div
                            key={drum.id}
                            className="drum-pad"
                            id={drum.id}
                            onClick={handleAudio} // Mouse click handler
                            tabIndex={0} // Allows keyboard focus
                            role="button" // Screen readers recognize this as a button
                            aria-label={`Play ${drum.id}`} // Accessibility label
                            onKeyPress={(e) => {
                                // Trigger click on Enter or Space
                                if (e.key === "Enter" || e.key === " ") handleAudio(e);
                            }}
                        >
                            {/* Audio element for each pad */}
                            <audio
                                src={drum.audio}
                                className="clip"
                                id={drum.key}
                                preload="auto" // Preload audio for instant playback
                            ></audio>
                            {drum.key} {/* Display the keyboard key */}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default App;
