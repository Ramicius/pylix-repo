"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DocBar() {
    const pathname = usePathname();

    const isActive = (href: string) =>
        pathname === href || pathname.startsWith(href + "/");

    return (
        <div className="h-90 w-full flex justify-center items-center flex-col gap-7">
            {/* Introduction */}
            <Link
                href="/documentation/introduction"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 transition 
                ${isActive("/documentation/introduction") ? "border-b-[5px] border-[#654BF6] font-bold" : "hover:border-b-2 border-[#654BF6] hover:font-bold"}`}>
                <p className="text-[30px] font-normal text-[#654BF6] cursor-pointer">Introduction</p>
            </Link>
            {/* When the user clicks on the “Endpoints” tab on the Documentations page, the website shall display the Documentations/Endpoints page. */}
            <Link
                href="/documentation/second"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 transition 
                ${isActive("/documentation/second") ? "border-b-[5px] border-[#654BF6] font-bold" : "hover:border-b-2 border-[#654BF6] hover:font-bold"}`}>
                <p className="text-[30px] font-normal text-[#654BF6] cursor-pointer">Endpoints</p>
            </Link>
            {/* When the user clicks on the “Transactions” tab on the Documentations page, the website shall display the Documentations/Transactions page. */}
            <Link
                href="/documentation/third"
                className={`flex flex-row items-center gap-6 w-[250px] px-2 py-3 transition 
                ${isActive("/documentation/third") ? "border-b-[5px] border-[#654BF6] font-bold" : "hover:border-b-2 border-[#654BF6] hover:font-bold"}`}>
                <p className="text-[30px] font-normal text-[#654BF6] cursor-pointer">Transactions</p>
            </Link>
        </div>
    )
}
