import React from "react";

interface FloatingButtonProps {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({ icon, label, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`flex items-center justify-center gap-2 
                        px-5 py-4 rounded-full shadow-lg shadow-gray-400/50
                        bg-primary text-white font-medium transition 
                        hover:bg-primary/90 active:scale-95`}
        >
            <span className="w-5 h-5">{icon}</span>
            <span>{label}</span>
        </button>
    );
};

export default FloatingButton;
