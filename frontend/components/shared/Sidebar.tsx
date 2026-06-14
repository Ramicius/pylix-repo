"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
    const pathname = usePathname();

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(href + "/");

    return (
        <div className="h-90 w-full flex justify-center items-center flex-col gap-7">
            {/* dashboard */}
            <Link
                href="/dashboard"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 rounded-lg transition 
                ${isActive("/dashboard") ? "bg-gray-300" : "hover:bg-gray-200"}`}>
                <div className="h-12 w-12 rounded-full">
                    <img src="/dashboard.svg" alt="icon" className="h-full w-full" />
                </div>
                <p className="text-[20px] font-normal text-[#654BF6] hover:font-bold cursor-pointer">Dashboard</p>
            </Link>
            {/* When the user clicks on the “Analytics” tab on the Dashboard page, the website shall display the Analytics page */}
            <Link
                href="/analytics"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 rounded-lg transition 
                ${isActive("/analytics") ? "bg-gray-300" : "hover:bg-gray-200"}`}>
                <div className="h-12 w-12 rounded-full">
                    <img src="/analytics.svg" alt="icon" className="h-full w-full" />
                </div>
                <p className="text-[20px] font-normal text-[#654BF6] hover:font-bold cursor-pointer">Analytics</p>
            </Link>
            {/* When the user clicks on the “Documentations” tab on the Dashboard page, the website shall display the Documentations page. */}
            <Link
                href="/documentation/introduction"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 rounded-lg transition 
                ${isActive("/documentation/introduction") ? "bg-gray-300" : "hover:bg-gray-200"}`}>
                <div className="h-12 w-12 rounded-full">
                    <img src="/documentation.svg" alt="icon" className="h-full w-full" />
                </div>
                <p className="text-[20px] font-normal text-[#654BF6] hover:font-bold cursor-pointer">Documentation</p>
            </Link>
            {/* When the user clicks on the “Settings” tab on the Dashboard page, the website shall display the Settings page. */}
            <Link
                href="/settings"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 rounded-lg transition 
                ${isActive("/settings") ? "bg-gray-300" : "hover:bg-gray-200"}`}>
                <div className="h-12 w-12 rounded-full">
                    <img src="/settings.svg" alt="icon" className="h-full w-full" />
                </div>
                <p className="text-[20px] font-normal text-[#654BF6] hover:font-bold cursor-pointer">Settings</p>
            </Link>
        </div>
    )
}
