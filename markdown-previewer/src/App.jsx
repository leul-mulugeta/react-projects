import { useState, useMemo } from "react";
import { marked } from "marked";
import DOMPurify from "dompurify";
import "./App.css";
import "github-markdown-css/github-markdown.css";

// Configure marked to interpret single newlines as <br> tags
marked.setOptions({
    breaks: true,
});

// Example markdown text to display initially
const example = `# This is an H1 Heading

## This is an H2 Subheading

**This text is bold**

Here is a link to [freeCodeCamp](https://www.freecodecamp.org).

Inline code example: \`const x = 42;\`

\`\`\`js
// This is a code block in JavaScript
function greet() {
    console.log("Hello, world!");
}
\`\`\`

- This is a list item

> This is a blockquote.

![React Logo](https://reactjs.org/logo-og.png)`;

function App() {
    // State to hold the markdown input
    const [input, setInput] = useState(example);

    // Memoize the parsed and sanitized HTML to avoid unnecessary recalculations
    // Only recalculates when 'input' changes
    const sanitizedHtml = useMemo(() => {
        return DOMPurify.sanitize(marked.parse(input));
    }, [input]);

    return (
        <div id="container">
            <div className="pane">
                <div className="pane-title">Editor</div>
                <textarea
                    id="editor"
                    aria-label="Editor"
                    value={input} // Controlled input
                    onChange={(event) => setInput(event.target.value)} // Update state on typing
                    spellCheck={false}
                ></textarea>
            </div>
            <div className="pane">
                <div className="pane-title">Preview</div>
                <div
                    id="preview"
                    className="markdown-body" // GitHub-style Markdown styling
                    aria-label="Preview"
                    dangerouslySetInnerHTML={{
                        __html: sanitizedHtml, // Render sanitized HTML from Markdown input
                    }}
                    aria-live="polite"
                ></div>
            </div>
        </div>
    );
}

export default App;
