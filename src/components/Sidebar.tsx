import React from "react";
import MenuItem from "./MenuItem";
import FloatingButton from "./FloatingButton";
import { InboxIcon, PaperAirplaneIcon, DocumentTextIcon, TrashIcon, PencilIcon } from "@heroicons/react/24/outline";

const Sidebar: React.FC = () => {
    return (
        <aside className="w-64 bg-base-100 border-r border-base-300 p-4 hidden md:flex flex-col relative">
            {/* Floating Button inside sidebar */}
            <div className="mb-6 flex justify-start w-full">
                <FloatingButton
                    icon={<PencilIcon className="w-5 h-5" />}
                    label="Compose"
                    onClick={() => alert("Compose clicked!")}
                />
            </div>

            {/* Menu items */}
            <ul className="menu menu-lg w-56 flex-1">
                <MenuItem to="/inbox" label="Inbox" icon={<InboxIcon className="w-5 h-5" />} />
                <MenuItem to="/sent" label="Sent" icon={<PaperAirplaneIcon className="w-5 h-5" />} />
                <MenuItem to="/draft" label="Draft" icon={<DocumentTextIcon className="w-5 h-5" />} />
                <MenuItem to="/trash" label="Trash" icon={<TrashIcon className="w-5 h-5" />} />
            </ul>
        </aside>
    );
};

export default Sidebar;
