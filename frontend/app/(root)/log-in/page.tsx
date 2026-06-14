'use client'

import { Input } from "@/components/ui/input";
import { Rubik } from "next/font/google"
import { useSession, signIn } from 'next-auth/react';
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const Page = () => {

    const [creds, setCreds] = useState({ email: "", password: "" });
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCreds((prev) => ({ ...prev, [name]: value }));
    };

    // Function to handle sign in
    const handleSignIn = async () => {
        setLoading(true);
        const res = await signIn('credentials', {
            redirect: false,
            email: creds.email,
            password: creds.password,
        });

        if (res?.error) {
            setLoading(false);
        } else {
            setLoading(false);
            setCreds({ email: "", password: "" });

            const sessionRes = await fetch('/api/auth/session');
            const sessionData = await sessionRes.json();

            if (sessionData?.user?.firstTimeLogIn) {
                router.push('/change-password');
            } else {
                router.push('/dashboard');
            }
        }
    };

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
                        {/* The right part which have "Login", "Contact Us" */}
                    </div>
                    {/* The bottom part of the page */}
                    <div className="h-280 w-full flex flex-row justify-center items-center bg-gradient-to-r from-[#033fa8] via-[#00113b] to-[#00113b]">
                        {/* Log In form */}
                        <div className="w-[650px] h-[700px] rounded-2xl bg-white flex flex-col justify-center items-center">
                            <p className="text-[50px] font-bold mb-8">Welcome to Pylix</p>
                            <img src="/logo.jpg" alt="icon" className="h-[150px] w-[150px]" />
                            <div className="w-4/5 mt-5">
                                <p className="text-gray-500 font-bold text-[25px] mb-1">Email:</p>
                                <Input
                                    type="text"
                                    className="
                                        rounded-none border-0 border-b border-gray-300 shadow-none text-[25px]
                                        focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none
                                        focus-visible:border-b-2 focus-visible:border-blue-500 p-0"
                                    name="email"
                                    value={creds.email}
                                    onChange={handleChange}
                                />

                            </div>
                            <div className="w-4/5 mt-7">
                                <p className="text-gray-500 font-bold text-[25px] mb-1">Password:</p>
                                <Input
                                    type="password"
                                    className="
                                        rounded-none border-0 border-b border-gray-300 shadow-none text-[25px]
                                        focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none
                                        focus-visible:border-b-2 focus-visible:border-blue-500 p-0"
                                    name="password"
                                    value={creds.password}
                                    onChange={handleChange}
                                />

                            </div>
                            <button onClick={handleSignIn} className="bg-gradient-to-r w-4/5 h-[60px] text-[25px] font-semibold from-[#48A2E1] via-[#3357B5] to-[#4223A4] text-white rounded-md p-2 mt-10">{loading ? 'Loading...' : 'Log In'}</button>
                            {/* forgot password link */}
                            <Link href="/forgot-password" className="text-blue-500 mt-4 text-[20px]">Forgot Password?</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
export default Page;