import React from "react";
import { Link, useLocation } from "react-router-dom";

interface MenuItemProps {
    to: string;
    label: string;
    icon?: React.ReactNode;
}

const MenuItem: React.FC<MenuItemProps> = ({ to, label, icon }) => {
    const location = useLocation();
    const isActive = location.pathname === to; // check if current path matches

    return (
        <li>
            <Link
                to={to}
                className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${isActive
                    ? "bg-base-300 text-primary-content font-medium"
                    : "text-base-content hover:bg-base-200"
                    }`}
            >
                {icon && <span className="w-5 h-5">{icon}</span>}
                <span>{label}</span>
            </Link>
        </li>
    );
};

export default MenuItem;
