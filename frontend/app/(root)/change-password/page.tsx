'use client'

import { Input } from '@/components/ui/input';
import { updateCompanyPassword } from '@/lib/actions/company.actions';
import { useSession } from 'next-auth/react'
import { Rubik } from 'next/font/google';
import Link from 'next/link';
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation';

const rubikFont = Rubik({
    subsets: ["latin"],
    weight: ["400"]
})

const Page = () => {

    const { data: session } = useSession();
    const router = useRouter();
    const [creds, setCreds] = useState({ password: "", confirmPassword: "" });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCreds((prev) => ({ ...prev, [name]: value }));
    };

    const handleChangePassword = async () => {
        setLoading(true);
        if (creds.password !== creds.confirmPassword) {
            alert("Passwords do not match");
            setLoading(false);
            return;
        }
        if (creds.password.length < 12) {
            alert("Password must be at least 12 characters");
            setLoading(false);
            return;
        }

        try {
            await updateCompanyPassword(creds.password);
            router.push('/dashboard');
            setCreds({ password: "", confirmPassword: "" });
        } catch {
            alert("Failed to update password");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        if (session?.user?.email === undefined && session === null) {
            router.push('/log-in');
        }
    }, [session, router]);

    return (
        <div className={`h-screen w-screen flex justify-center items-center bg-[#d7d7ce] ${rubikFont.className}`}>
            <div className="h-320 w-700 bg-gradient-to-t from-[#48A2E1] via-[#3357B5] to-[#4223A4] rounded-[25px]" style={{ borderWidth: 2, boxShadow: '0px 8px 10px -4px grey' }}>
                <div className="h-full w-full rounded-[25px] flex flex-col overflow-hidden">
                    <div className="h-40 w-full flex flex-row border-b-2 border-gray-300">
                        <Link href={'/'} className="h-full w-130 flex flex-row justify-center items-center gap-6 cursor-pointer">
                            <div className="h-35 w-35 rounded-full p-5 bg-white">
                                <img src="/logo.jpg" alt="icon" className="h-full w-full" />
                            </div>
                            <p className="text-[60px] font-bold text-white">Pylix</p>
                        </Link>
                    </div>
                    <div className="h-280 w-full flex flex-row justify-center items-center bg-gradient-to-r from-[#033fa8] via-[#00113b] to-[#00113b]">
                        <div className="w-[650px] h-[700px] rounded-2xl bg-white flex flex-col justify-center items-center">
                            <p className="text-[50px] font-bold mb-8">Change Password</p>
                            <img src="/logo.jpg" alt="icon" className="h-[150px] w-[150px]" />
                            <div className="w-4/5 mt-5">
                                <p className="text-gray-500 font-bold text-[25px] mb-1">New Password:</p>
                                <Input
                                    type="password"
                                    className="rounded-none border-0 border-b border-gray-300 shadow-none text-[25px] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none focus-visible:border-b-2 focus-visible:border-blue-500 p-0"
                                    name="password"
                                    value={creds.password}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="w-4/5 mt-7">
                                <p className="text-gray-500 font-bold text-[25px] mb-1">Confirm Password:</p>
                                <Input
                                    type="password"
                                    className="rounded-none border-0 border-b border-gray-300 shadow-none text-[25px] focus-visible:ring-0 focus-visible:ring-offset-0 focus-visible:shadow-none focus-visible:border-b-2 focus-visible:border-blue-500 p-0"
                                    name="confirmPassword"
                                    value={creds.confirmPassword}
                                    onChange={handleChange}
                                />
                            </div>
                            <button onClick={handleChangePassword} className="bg-gradient-to-r w-4/5 h-[60px] text-[25px] font-semibold from-[#48A2E1] via-[#3357B5] to-[#4223A4] text-white rounded-md p-2 mt-10">{loading ? 'Loading...' : 'Change Password'}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
export default Page;
