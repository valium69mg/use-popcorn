import { useState } from "react";

const containerStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
};


const starContainerStyle = {
    display: 'flex',
};


export default function StarRating({maxRating = 5, color = "#FCC419", size = "48", className = "", 
        messages = [], defaultRating = 0, setExternalRating = null}) {

    const [rating, setRating] = useState(defaultRating);
    const [tempRating, setTempRating] = useState(0);

    const textStyle = {
        lineHeight: '0',
        margin: '0',
        color: color
    };

    function handleRating(rating) {
        setRating(rating + 1)
        if (setExternalRating !== null) setExternalRating(rating + 1);

        }

    function isFull(starRating) {
        return tempRating != 0 ? ((starRating + 1) <= tempRating) : ((starRating + 1) <= rating)
    }

    function getCurrentRating() {
        if (messages.length != maxRating) return (tempRating != 0 ? tempRating : rating) || "";
        return tempRating != 0 ? messages[tempRating - 1] : messages[rating - 1]
    }

    return (
        <div style={containerStyle} className={className}>
            <div style={starContainerStyle}>
                {Array.from({length:  maxRating}, (_,i) => 
                <Star 
                    key={i} 
                    onRate={() => handleRating(i)} 
                    full={isFull(i)}
                    onMouseEnter={() => setTempRating(i + 1)}
                    onMouseLeave={() => setTempRating(0)}
                    color={color}
                    size={size}
                />
                )}
            </div>
            <p style={textStyle}> {getCurrentRating()} </p>
        </div>
    )
}


function Star({onRate, full, onMouseEnter, onMouseLeave, color, size}) {

    const startStyle = {
        width: `${size}px`,
        height: `${size}px`,
        display: 'block',
        cursor: 'pointer'
    }
    return (
        <span style={startStyle} role='button' onClick={onRate} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
        {
            full ? 
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill={color}
                stroke={color}
                >
                <path
                    d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                />
            </svg>
            :
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke={color}
                >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="{2}"
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                />
            </svg>
        }
        </span>

    )
}