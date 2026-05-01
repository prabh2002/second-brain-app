import type { ReactElement } from "react";

interface ButtonProps {
    variant: "primary" | "secondary";
    text: string;
    startIcon?: ReactElement;
    onClick?: () => void
}

const variantClasses = {
    "primary": "bg-purple-600 text-white hover:shadow-lg hover:scale-105 active:scale-95",
    "secondary": "bg-purple-200 text-purple-600 hover:shadow-lg hover:scale-105 active:scale-95",
};

const defaultStyles = "px-4 py-2 rounded-md font-light flex items-center transition-all duration-200 cursor-pointer"


export function Button({variant, text, startIcon, onClick}: ButtonProps) {
    return <button onClick={onClick} className={variantClasses[variant] + " " + defaultStyles}>
        <div className="pr-2">
            {startIcon}
        </div>
        
        {text}
    </button>
}