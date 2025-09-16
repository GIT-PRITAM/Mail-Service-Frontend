// MainContent.tsx
import React from "react";
import type { ReactNode } from "react";


interface MainContentProps {

    children?: ReactNode;

}

const MainContent: React.FC<MainContentProps> = ({ children }) => {
    return (
        <div className="card bg-base-100 shadow-md p-6">
            {children}
        </div>
    );
};

export default MainContent;
