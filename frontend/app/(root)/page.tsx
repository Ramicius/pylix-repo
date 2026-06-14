'use client'

import { Rubik } from "next/font/google"
import Landpage from "@/components/shared/Landpage";
import Contact from "@/components/shared/Contact";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

export const handleSignOut = () => {
        signOut();
    }

const Page = () => {

    const {data: session, status} = useSession();


    return (
        // the laptop screen
        <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
            {/* the box in the middle of big screen */}
            <div className="h-320 w-700 bg-gradient-to-t from-[#48A2E1] via-[#3357B5] to-[#4223A4] rounded-[25px]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                {/* container for splitting the white box into two sections */}
                <div className="h-full w-full rounded-[25px] flex flex-col overflow-hidden">
                    {/* The top part of the page */}
                    <div className="h-40 w-full flex flex-row border-b-2 border-gray-300">
                        {/* The logo and website name part */}
                        <Link href={'/'} className="h-full w-130 flex flex-row justify-center items-center gap-6 cursor-pointer">
                            <div className="h-35 w-35 rounded-full p-5 bg-white">
                                <img src="/logo.jpg" alt="icon" className="h-full w-full" />
                            </div>
                            <p className="text-[60px] font-bold text-white">Pylix</p>
                        </Link>
                        {/* The middle part where we have "Dahboard", "Term of Use", "Privacy Policy" */}
                        <Landpage />
                        {/* The right part which have "Login", "Contact Us" */}
                        <div className="h-full w-160 flex flex-row justify-center items-center gap-2">
                            {/* When new user clicks the “Login” button, the website shall allow the user to login. */}
                            {status === "authenticated" && <div className="h-25 w-70 rounded-md flex justify-center items-center">
                                <p className="text-[30px] font-bold text-[#4223A4] bg-white cursor-pointer rounded-md px-10 py-2" onClick={handleSignOut}>Log Out</p>
                            </div>}
                            {status === "unauthenticated" && <div className="h-25 w-70 rounded-md flex justify-center items-center">
                                <Link href={'/log-in'} className="h-full w-full flex justify-center items-center">
                                    <p className="text-[30px] font-bold text-[#4223A4] bg-white cursor-pointer rounded-md px-10 py-2">Log In</p>
                                </Link>
                            </div>}
                            {/* When the user clicks the “Contact Us” button, the website shall allow the user to contact the platform’s team. */}
                            <div className="h-full w-full rounded-md flex justify-center items-center">
                                <Contact />
                            </div>
                        </div>
                    </div>
                    {/* The bottom part of the page */}
                    <div className="h-280 w-full flex flex-row bg-gradient-to-r from-[#033fa8] via-[#00113b] to-[#00113b]">
                        <div className="h-full w-350 flex flex-col items-center justify-center gap-10">
                            <div className=" w-280 ml-[200px] flex flex-col gap-10">
                                <div className="flex flex-col gap-6 mb-7">
                                    <p className="h-[70px] text-[90px] font-bold text-white">Create</p>
                                    <p className="h-[70px] text-[90px] font-bold text-white">Manage</p>
                                    <p className="h-[70px] text-[90px] font-bold text-white">Grow</p>
                                </div>
                                <div className="mt-[20px]">
                                    <p className="text-[40px] text-white">From wallet to rewards -- manage your coins, <br />
                                        automate your ecosystem, and turn engagement into</p>
                                    <p className="text-[70px] font-bold text-amber-400">Value.</p>
                                </div>
                                <div className="flex flex-row items-center gap-2">
                                    <p className="text-[40px] text-white">Build your token economy with </p>
                                    <p className="text-[40px] font-bold text-white">Pylix.</p>
                                </div>
                                <Link href="\dashboard" className="h-25 w-60 rounded-md flex justify-center items-center">
                                    <p className="text-[30px] font-extrabold text-[#033fa8] bg-white cursor-pointer rounded-full px-12 py-4">Try it Now</p>
                                </Link>
                            </div>
                        </div>
                        <div className="h-full w-350">
                            <div className="relative aspect-video">
                                <video className="h-280 w-full ml-[150px]" src="/coins1.mp4" loop autoPlay={true} muted preload="metadata" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
export default Page