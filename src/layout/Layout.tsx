// Layout.tsx
import React from "react";
import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import MainContent from "../components/MainContent";

interface LayoutProps {
    children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="flex flex-col min-h-screen w-screen bg-base-200">
            {/* Navbar */}
            <Navbar />

            {/* Sidebar + Main */}
            <div className="flex flex-1">
                {/* Sidebar */}
                <Sidebar />

                {/* Main Content */}
                <div className="flex-1 p-6 overflow-y-auto">
                    <MainContent>
                        {children}
                    </MainContent>
                </div>
            </div>
        </div>
    );
};

export default Layout;
