'use client';

import { Rubik } from "next/font/google"
import Landpage from "@/components/shared/Landpage";
import Privacy from "@/components/shared/Privacy";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { handleSignOut } from "../page";

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const Page = () => {

    const { data: session, status } = useSession();

    return (
        // the laptop screen
        <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
            {/* the box in the middle of big screen */}
            <div className="h-320 w-700 bg-gradient-to-t from-[#48A2E1] via-[#3357B5] to-[#4223A4] rounded-[25px]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                {/* container for splitting the white box into two sections */}
                <div className="h-full w-full rounded-[60px] flex flex-col overflow-hidden">
                    {/* The top part of the page */}
                    <div className="h-40 w-full flex flex-row border-b-2 border-gray-300">
                        {/* The logo and website name part */}
                        <Link href={'/'} className="h-full w-130 flex flex-row justify-center items-center gap-6">
                            <div className="h-35 w-35 rounded-full p-5 bg-white">
                                <img src="/logo.jpg" alt="icon" className="h-full w-full" />
                            </div>
                            <p className="text-[60px] font-bold text-white">Pylix</p>
                        </Link>
                        {/* The middle part where we have "Dahboard", "Term of Use", "Privacy Policy" */}
                        <Landpage />
                        {/* The right part which have "Login", "Contact Us" */}
                        <div className="h-full w-160 flex flex-row justify-center items-center gap-2">
                            {/* The Login button */}
                            {status === "authenticated" && <div className="h-25 w-70 rounded-md flex justify-center items-center">
                                <p className="text-[30px] font-bold text-[#4223A4] bg-white cursor-pointer rounded-md px-10 py-2" onClick={handleSignOut}>Log Out</p>
                            </div>}
                            {status === "unauthenticated" && <div className="h-25 w-70 rounded-md flex justify-center items-center">
                                <Link href={'/log-in'} className="h-full w-full flex justify-center items-center">
                                    <p className="text-[30px] font-bold text-[#4223A4] bg-white cursor-pointer rounded-md px-10 py-2">Log In</p>
                                </Link>
                            </div>}
                            {/* The Contact Us button */}
                            <div className="h-25 w-60 rounded-md flex justify-center items-center">
                                <p className="text-[30px] font-normal text-white border-2 border-white rounded-md px-8 py-2">Contact Us</p>
                            </div>
                        </div>
                    </div>
                    {/* The bottom part of the page */}
                    <div className="h-280 w-full flex justify-center items-center">
                        <div className="h-full w-400 bg-white border-r-2 border-l-2 border-gray-300 flex justify-center overflow-hidden">
                            <Privacy />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Page