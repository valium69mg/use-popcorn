
import { useState } from "react"

export default function TextExpander({children, collapsedNumWords = 50, collapsedButtonColor = "#ff6622", 
    expandButtonText = "Show Text", collapseButtonText = "Collapse text"
}) {

    const [collapsed, setCollapsed] = useState(true);

    const buttonStyle = {
        color: collapsedButtonColor,
        cursor: 'pointer'
    }

    const textExpanderStyle = {
        fontFamily: "sans-seriff",
        padding: "10px",
        border: "1px solid #ccc",
        borderRadius: "7px",
        backgroundColor: "#f7f7f7"
    }

    const toggleCollapsed = (collapsed) => {
        setCollapsed(!collapsed);
    }

    const fullText = typeof children === "string" ? children : String(children);
    const words = fullText.split(" ");

    const displayText = collapsed
        ? words.slice(0, collapsedNumWords).join(" ") + "..."
        : fullText;

    return (
        <div style={textExpanderStyle}>
            {displayText} 
            <a onClick={() => toggleCollapsed(collapsed)} style={buttonStyle}> {collapsed === true ? expandButtonText : collapseButtonText} </a>
        </div>
    )
}