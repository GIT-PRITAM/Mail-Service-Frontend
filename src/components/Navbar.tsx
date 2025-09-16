import React from "react";
import { UserCircleIcon } from "@heroicons/react/24/solid";

const Navbar: React.FC = () => {
    return (
        <div className="navbar bg-base-100 px-4">
            {/* Left - Brand */}
            <div className="flex-1">
                <a className="btn btn-ghost normal-case text-xl">MyApp</a>
            </div>

            {/* Center - Search */}
            <div className="absolute left-72 md:block w-1/3">
                <div className="form-control w-full">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="input input-bordered focus:outline-none w-full rounded-full"
                    />
                </div>
            </div>

            {/* Right - Profile */}
            <div className="flex-none ml-4">
                <div className="avatar">
                    <UserCircleIcon className="h-10 w-10 text-primary" />
                </div>
            </div>
        </div>
    );
};

export default Navbar;
